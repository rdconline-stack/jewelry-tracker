// @ts-ignore
import CryptoJS from 'crypto-js';
import {keysToCamel} from "~/server/utils/responseUtil";
import {setRequestFormat} from "~/server/utils/requestUtil";

const buildHeader = (event: any, component: string, permission: string) => {
    const cookie = parseCookies(event);
    const customCookie = JSON.parse(event.node.req.headers.customcookie || '{}');
    let userId = cookie.user_id ?? customCookie.user_id;
    userId = userId ? decryptAES(userId) : '';
    const config = useRuntimeConfig();
    return {
        'Authorization': `Bearer ${cookie.token}`,
        'MerchantKey': config.merchantKey,
        // 'Content-Type': 'application/json',
        'ts': new Date().getTime(),
        'token': config.gatewayToken,
        'LoginToken': cookie.token || customCookie.token,
        'component': component,
        'permission': permission,
        'userid': userId
    }
}
export default async function requestAPI(event: any, path: string, component: string, permission: string, customParams: any = {}) {
    try {
        const config = useRuntimeConfig();
        const headers = {
            ...event.node.req.headers,
            ...buildHeader(event, component, permission)
        };
        const userId = headers['userid'];
        // @ts-ignore
        const url: string = config.gatewayApi + path;
        const query = setRequestFormat(await getQuery(event));
        if (query.only_me === 'true') {
            const onlyProp = customParams?.onlyMeProp || 'created_by';
            query[onlyProp] = userId;
        }
        const options = {
            method: event.node.req.method,
            headers: headers,
            params: {...query, ...customParams},
            body: null
        };
        if (options.method !== 'GET') {
            options.body = setRequestFormat(await readBody(event));
            if (options.body) {
                // @ts-ignore
                options.body.created_by = userId;
                // @ts-ignore
                // options.headers['content-length'] = JSON.stringify(options.body).length;
            }
        }
        delete options.headers['content-length'];
        // console.log('options', options)
        // console.log('url', url)
        const res: any = await $fetch(
            url,
            options
        );
        const formatted = formatResponse(res);
        if (formatted.data && formatted.data.length) {
            formatted.data = await setUpUserAction(formatted.data, event);
        } else if (formatted.data?.records) {
            formatted.data.records = await setUpUserAction(formatted.data.records, event);
        } else if (formatted?.data?.createdBy) {
            formatted.data = (await setUpUserAction([formatted.data], event))[0];
        }
        setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
        // setResponseHeader(event, 'x-app-version', '1.0.3');
        return formatted;
    } catch (e) {
        return formatError(e);
    }
};

export const formatResponse = (res: any) => {
    const response = keysToCamel(res.response);
    if (response?.data?.records && response?.data?.pagination) {
        response.data.records = response.data.records.map((rc: any, index: number) => {
            return {
                ...rc,
                index: index + 1 + (response.data.pagination.limit * (response.data.pagination.page - 1))
            }
        })
    }
    return response
}
export const formatError = (e: any) => {
    return {
        errorCode: e.statusCode,
        message: e.message.replace(process.env.GATEWAY_API, ''),
        error: e
    }
}
export const getUserActions = async (event: any, userIds: number[]) => {
    try {
        userIds = [...new Set(userIds.filter(ui => ui && Number.isInteger(ui)))];
        if (userIds.length === 0) {
            return {
                data: []
            }
        }
        const config = useRuntimeConfig();
        const headers = {
            ...event.node.req.headers,
            ...buildHeader(event, 'mg_user', 'read')
        };
        // @ts-ignore
        const url: string = config.gatewayApi + 'mg/list/user_action';
        const joins = userIds.join(",");
        const query = {user_ids: joins};
        const options = {
            method: 'get',
            headers: headers,
            params: query
        };
        const res: any = await $fetch(
            url,
            // @ts-ignore
            options
        );
        return formatResponse(res);
    } catch (e) {
        return formatError(e);
    }
}
export const setUpUserAction = async (records: any[], event: any) => {
    records = records.filter(rc => rc);
    if (records && records.length) {
        const userIds = records.map((rc: any) => rc?.createdBy).concat(records.map((rc: any) => rc?.updatedBy));
        const users = await getUserActions(event, userIds);
        const map: any = {};
        if (users.data && users.data.length) {
            users.data.forEach((u: any) => {
                map[u.id] = u.profile
            });
        }
        return records.map((rc: any) => {
            return {
                ...rc,
                createdByProfile: (map[rc.createdBy] || {firstname: 'unknown'}),
                updatedByProfile: (rc.updatedBy ? (map[rc.updatedBy] || {firstname: 'unknown'}) : null)
            }
        });
    }
    return [];
}

export const encryptAES = (text: string) => {
    const secret = useRuntimeConfig().gatewayEncKey;
    return CryptoJS.AES.encrypt(text, secret).toString();
}
export const encryptPassword = (text: string) => {
    const utf = CryptoJS.enc.Utf8.parse(useRuntimeConfig().gatewayEncKey);
    const encPass = CryptoJS.HmacMD5(text, utf).toString();
    return encPass;
}
export const decryptAES = (encryptedBase64: string) => {
    encryptedBase64 = encryptedBase64.replaceAll(' ', '+');
    encryptedBase64 = decodeURIComponent(encryptedBase64);
    const secret = useRuntimeConfig().gatewayEncKey;
    const decrypted = CryptoJS.AES.decrypt(encryptedBase64, secret);
    if (decrypted) {
        try {
            const str = decrypted.toString(CryptoJS.enc.Utf8);
            if (str.length > 0) {
                return str;
            } else {
                // return 'error 1';
                return '';
            }
        } catch (e) {
            // return 'error 2';
            return '';
        }
    }
    // return 'error 3';
    return '';
}
