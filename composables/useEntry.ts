import type {PaginatedData} from "~/types/pagination";

export const useEntry = () => {
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        if(filter.jewellerIds && filter.jewellerIds.length) {
            filter.jewellerIds = filter.jewellerIds.join(',');
        }
        return await useAuthFetch<PaginatedData<any>>('/api/entry_list', {
            params: filter
        });
    };
    const detail = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_detail', {
            params: filter
        });
    };
    const materialNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return  await useAuthFetch<any[]>('/api/entry_material_note', {
            params: filter
        });

    };
    const stoneNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_stone_note', {
            params: filter
        });
    };
    const addStoneNote =  async (body: any) => {
        return await useAuthFetch<any>('/api/entry_stone_note', {body, method: 'put'});
    };
    const add = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'post'});
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'put'});
    };
    const upsertJeweller = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_jeweller', {body, method: 'put'});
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
        addStoneNote,
        upsertJeweller,
        add
    });
}