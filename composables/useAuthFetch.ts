import type {ResponseData} from "~/types/response.data";

export const useAuthFetch = async <T>(url: string, option: any = {}) => {
    try{
        const response = await $fetch.raw<ResponseData<T>, any>(url, option);
        // console.log(response.headers.get('x-app-version'))
        const {data, errorCode, message} = (response._data || {errorCode: '500', message: $t('error'), data: {}} )
        let resData: any = null;
        const method = option.method ?? 'GET';
        let type = 'info';
        let timeout = 2000;
        let versionUpdate = false;
        let errorMessage = message;
        switch (parseInt(errorCode)) {
            case 200:
            case 201: {
                if (method !== 'GET') {
                    resData = data || true;
                } else {
                    resData = data;
                }
                if(process.client) {
                    const serverVersion: string | null = response.headers.get('x-app-version');
                    const clientVersion: string | null = localStorage.getItem('appVersion');

                    if (clientVersion != serverVersion) {
                        timeout = 10000;
                        errorMessage = $t('availableUpdate');
                        versionUpdate = true;
                    }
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
            message: errorMessage,
            messageData: (data?.message || ''),
            show: (method !== 'GET') || versionUpdate,
            versionUpdate,
            type, timeout
        };
        return resData;
    }catch {
        return null;
    }
}
