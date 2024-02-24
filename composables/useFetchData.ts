import type {ResponseData} from "~/utils/ResponseData";

export const useFetchData = async <T>(url: string, option: any = {}) => {
    const {data} = await useFetch<ResponseData<T>, any>(url, option);
    if(data.value) {
        const {errorCode, message} = data.value;
        useDefaultSnackbar().value = {errorCode, message, method: option.method || 'GET'};
        return data.value.data;
    }
    return null;
}
