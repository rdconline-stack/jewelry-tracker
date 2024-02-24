import {PaginatedData} from "~/utils/PaginatedData";

export const useEntry = () => {
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        const data: PaginatedData<any> = await useAuthFetch<PaginatedData<any>>('/api/entry_list', {
            params: filter
        });
        return data;
    };
    const detail = async (filter: {entryId: number}): Promise<any[]> => {
        const data: any[] = await useAuthFetch<any[]>('/api/entry_detail', {
            params: filter
        });
        return data;
    };
    const materialNotes = async (filter: {entryId: number}): Promise<any[]> => {
        const data: any[] = await useAuthFetch<any[]>('/api/entry_material_note', {
            params: filter
        });
        return data;
    };
    const stoneNotes = async (filter: {entryId: number}): Promise<any[]> => {
        const data: any[] = await useAuthFetch<any[]>('/api/entry_stone_note', {
            params: filter
        });
        return data;
    };
    const addNew = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'post'});
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'put'});
    };
    const del = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'patch'});
    };
    return ({
        list,
        edit,
        delete: del,
        detail,
        materialNotes,
        stoneNotes,
        addNew
    });
}