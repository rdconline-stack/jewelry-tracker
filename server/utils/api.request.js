// @ts-ignore
import CryptoJS from 'crypto-js';
import { keysToCamel } from "~/server/utils/responseUtil";
import { setRequestFormat } from "~/server/utils/requestUtil";
const buildHeader = (event, component, permission) => {
    const cookie = parseCookies(event);
    const customCookie = JSON.parse(event.node.req.headers.customcookie || '{}');
    let userId = cookie.user_id ?? customCookie.user_id;
    userId = userId ? decryptAES(userId) : '';
    const config = useRuntimeConfig();
    return {
        'Authorization': config.gatewayAuth,
        'MerchantKey': config.merchantKey,
        // 'Content-Type': 'application/json',
        'ts': new Date().getTime(),
        'token': config.gatewayToken,
        'LoginToken': cookie.token || customCookie.token,
        'component': component,
        'permission': permission,
        'userid': userId
    };
};
export default async function requestAPI(event, path, component, permission, customParams = {}) {
    try {
        const config = useRuntimeConfig();
        const headers = {
            ...event.node.req.headers,
            ...buildHeader(event, component, permission)
        };
        const userId = headers['userid'];
        // @ts-ignore
        const url = config.gatewayApi + path;
        const query = setRequestFormat(await getQuery(event));
        if (query.only_me === 'true') {
            const onlyProp = customParams?.onlyMeProp || 'created_by';
            query[onlyProp] = userId;
        }
        const options = {
            method: event.node.req.method,
            headers: headers,
            params: { ...query, ...customParams },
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
        const res = await $fetch(url, options);
        const formatted = formatResponse(res);
        if (formatted.data && formatted.data.length) {
            formatted.data = await setUpUserAction(formatted.data, event);
        }
        else if (formatted.data?.records) {
            formatted.data.records = await setUpUserAction(formatted.data.records, event);
        }
        else if (formatted.data && formatted.data.createdBy) {
            formatted.data = (await setUpUserAction([formatted.data], event))[0];
        }
        return formatted;
    }
    catch (e) {
        return formatError(e);
    }
}
;
export const formatResponse = (res) => {
    const response = keysToCamel(res.response);
    if (response?.data?.records) {
        response.data.records = response.data.records.map((rc, index) => {
            return {
                ...rc,
                index: index + 1 + (response.data.pagination.limit * (response.data.pagination.page - 1))
            };
        });
    }
    return response;
};
export const formatError = (e) => {
    return {
        errorCode: e.statusCode,
        message: e.message.replace(process.env.GATEWAY_API, ''),
        error: e
    };
};
export const getUserActions = async (event, userIds) => {
    try {
        userIds = [...new Set(userIds.filter(ui => ui && Number.isInteger(ui)))];
        if (userIds.length === 0) {
            return {
                data: []
            };
        }
        const config = useRuntimeConfig();
        const headers = {
            ...event.node.req.headers,
            ...buildHeader(event, 'mg_user', 'read')
        };
        // @ts-ignore
        const url = config.gatewayApi + 'mg/list/user_action';
        const joins = userIds.join(",");
        const query = { user_ids: joins };
        const options = {
            method: 'get',
            headers: headers,
            params: query
        };
        const res = await $fetch(url, 
        // @ts-ignore
        options);
        return formatResponse(res);
    }
    catch (e) {
        return formatError(e);
    }
};
export const setUpUserAction = async (records, event) => {
    if (records && records.length) {
        const userIds = records.map((rc) => rc.createdBy).concat(records.map((rc) => rc.updatedBy));
        const users = await getUserActions(event, userIds);
        const map = {};
        if (users.data && users.data.length) {
            users.data.forEach((u) => {
                map[u.id] = u.profile;
            });
        }
        return records.map((rc) => {
            return {
                ...rc,
                createdByProfile: (map[rc.createdBy] || { firstname: 'unknown' }),
                updatedByProfile: (rc.updatedBy ? (map[rc.updatedBy] || { firstname: 'unknown' }) : null)
            };
        });
    }
    return [];
};
export const encryptAES = (text) => {
    const secret = useRuntimeConfig().gatewayEncKey;
    return CryptoJS.AES.encrypt(text, secret).toString();
};
export const encryptPassword = (text) => {
    const utf = CryptoJS.enc.Utf8.parse(useRuntimeConfig().gatewayEncKey);
    const encPass = CryptoJS.HmacMD5(text, utf).toString();
    return encPass;
};
export const decryptAES = (encryptedBase64) => {
    encryptedBase64 = encryptedBase64.replaceAll(' ', '+');
    encryptedBase64 = decodeURIComponent(encryptedBase64);
    const secret = useRuntimeConfig().gatewayEncKey;
    const decrypted = CryptoJS.AES.decrypt(encryptedBase64, secret);
    if (decrypted) {
        try {
            const str = decrypted.toString(CryptoJS.enc.Utf8);
            if (str.length > 0) {
                return str;
            }
            else {
                // return 'error 1';
                return '';
            }
        }
        catch (e) {
            // return 'error 2';
            return '';
        }
    }
    // return 'error 3';
    return '';
};
