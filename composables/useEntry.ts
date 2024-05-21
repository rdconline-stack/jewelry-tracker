import type {PaginatedData} from "~/types/pagination";

export const useEntry = () => {
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        if (filter.jewellerIds && filter.jewellerIds.length) {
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
    const detailList = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/entry_detail_list', {
            params: filter
        });
    };
    const materialNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_material_note', {
            params: filter
        });
    };
    const findById = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any>('/api/entry_find_by_id', {
            params: filter
        });
    };
    const countByJewellerId = async (): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_count_by_jeweller_id');
    };
    const stoneNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_stone_note', {
            params: filter
        });
    };
    const entryJewellers = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_jeweller', {
            params: filter,
        });
    };
    const entryNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry_notes_by_entry_id', {
            params: filter,
        });
    };
    const upsertStone = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_stone_note', {body, method: 'put'});
    };
    const upsertMaterial = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_material_note', {body, method: 'put'});
    };
    const upsertDetail = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_detail_upsert', {body, method: 'put'});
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
    const toggleFinishDetail = async (body: Partial<{
        jewelryId: number,
        entryId: number,
        isDeleted: boolean,
        note: Partial<{
            description: string,
            photoUrls: string
        }>
    }>) => {
        return await useAuthFetch<any>('/api/entry_detail_toggle_finish', {body, method: 'patch'});
    };
    const toggleFreezeDetail = async (body: Partial<{
        jewelryId: number,
        entryId: number,
        isFrozen: boolean,
        note: Partial<{
            description: string,
            photoUrls: string
        }>
    }>) => {
        return await useAuthFetch<any>('/api/entry_detail_toggle_freeze', {body, method: 'patch'});
    };
    const modifyDetailWeighSpare = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_detail_modify_weight_spare', {body, method: 'patch'});
    };
    const toggleCloseProgress = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_toggle_close_progress', {body, method: 'patch'});
    };
    return ({
        list,
        edit,
        delete: del,
        detail,
        detailList,
        materialNotes,
        entryNotes,
        findById,
        countByJewellerId,
        entryJewellers,
        toggleFinishDetail,
        toggleFreezeDetail,
        modifyDetailWeighSpare,
        toggleCloseProgress,
        stoneNotes,
        upsertStone,
        upsertMaterial,
        upsertJeweller,
        upsertDetail,
        add
    });
}