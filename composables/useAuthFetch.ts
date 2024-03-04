import type {ResponseData} from "~/types/response.data";

export const useAuthFetch = async <T>(url: string, option: any = {}) => {
    const {data} = await useFetch<ResponseData<T>, any>(url, option);
    if(data.value) {
        let resData: any = null;
        const method = option.method ?? 'GET';
        const {errorCode, message} = data.value;
        let color = 'primary';
        switch (errorCode) {
            case '200':
            case '201': {
                if(method !== 'GET'){
                    resData = true;
                }else{
                    resData = data.value.data;
                }
                break;
            }
            case '401': {
                return navigateTo('/login/options');
            }
            case '500': {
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
            // @ts-ignore
            message: (data.value.data?.message || message),
            method: option.method || 'GET',
            color
        };
        return resData;
    }
    return null;
}
