import type {ResponseData} from "~/types/response.data";

export const useAuthFetch = async <T>(url: string, option: any = {}) => {
    const {data} = await useFetch<ResponseData<T>, any>(url, option);
    if(data.value) {
        let resData: any = null;
        const method = option.method ?? 'GET';
        const {errorCode, message} = data.value;
        useDefaultSnackbar().value = {errorCode, message, method: option.method || 'GET'};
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
                resData = false;
            }
        }
        return resData;
    }
    return null;
}
