import type {ResponseData} from "~/types/response.data";

export const useAuthFetch = async <T>(url: string, option: any = {}) => {
    try{
        const {data, errorCode, message} = await $fetch<ResponseData<T>, any>(url, option);

        let resData: any = null;
        const method = option.method ?? 'GET';
        let type = 'info';
        let timeout = 2000;
        switch (parseInt(errorCode)) {
            case 200:
            case 201: {
                if (method !== 'GET') {
                    resData = data || true;
                } else {
                    resData = data;
                }
                break;
            }
            case 401: {
                useCookie<any>('token').value = null;
                await $fetch('/api/logout', {method: 'POST'});
                return navigateTo('/login/options');
            }
            case 500: {
                type = 'error';
                timeout = 5000;
                resData = false;
                break;
            }
            default: {
                timeout = 5000;
                type = 'warning';
                break;
            }
        }
        useDefaultSnackbar().value = {
            errorCode,
            message: message,
            messageData: (data?.message || ''),
            show: (method !== 'GET'),
            type, timeout
        };
        return resData;
    }catch {
        return null;
    }
}
