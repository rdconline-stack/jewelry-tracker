import {PaginatedData} from "~/utils/PaginatedData";

export const useJewelry = () => {
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        const data: PaginatedData<any> = await useAuthFetch<PaginatedData<any>>('/api/jewelry_list', {
            params: filter
        });
        return data;
    };
    const addNew = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'post'});
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'put'});
    };
    return ({
        list,
        edit,
        addNew
    });
}