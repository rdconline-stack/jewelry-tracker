import type {ResponseData} from "~/types/response.data";

export const useAuthFetch = async <T>(url: string, option: any = {}) => {
    try{
        const response = await $fetch.raw<ResponseData<T>, any>(url, option);
        // console.log(response.headers.get('x-app-version'))
        const {data, errorCode, message} = (response._data || {errorCode: '500', message: $t('error'), data: {}} )
        if(process.client) {
            const serverVersion = response.headers.get('x-app-version');
            const clientVersion = localStorage.getItem('appVersion');

            if (clientVersion !== serverVersion) {
                useDefaultSnackbar().value = {
                    errorCode: '200',
                    type: 'success',
                    message: $t('availableUpdate'),
                    show: true,
                    versionUpdate: true,
                    timeout: -1
                };
                return data || true;
            }
        }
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
