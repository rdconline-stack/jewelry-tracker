import type {ResponseData} from "~/types/response.data";

export const useAuthFetch = async <T>(url: string, option: any = {}) => {
    try{
        const {data, errorCode, message} = await $fetch<ResponseData<T>, any>(url, option);

        let resData: any = null;
        const method = option.method ?? 'GET';
        let color = 'primary';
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
                color = 'error';
                resData = false;
                break;
            }
            default: {
                color = 'warning';
                break;
            }
        }
        useDefaultSnackbar().value = {
            errorCode,
            message: message,
            method: option.method || 'GET',
            color
        };
        return resData;
    }catch {
        return null;
    }
}
