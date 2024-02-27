import type {PaginatedData} from "~/types/pagination";

export const useJewelry = () => {
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        // @ts-ignore
        return await useAuthFetch<PaginatedData<any>>('/api/jewelry_list', {
            params: filter
        });
    };
    const add = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'post'});
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'put'});
    };
    return ({
        list,
        edit,
        add
    });
}