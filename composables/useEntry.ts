import type {PaginatedData} from "~/types/pagination";

interface EntryData {
    detail: any;
    materials: any[];
    stones: any[];
    items: any[]
}

export const useEntry = () => {

    const entryStatuses = () => {

        const statuses: any[] = [
            {
                title: 'កំពុងដំណើរការ',
                value: 'in_progress',
                icon: 'mdi-account-hard-hat',
                color: ''
            },
            {
                title: 'បង្កក់',
                value: 'frozen',
                icon: 'mdi-pause-octagon-outline',
                color: 'grey'
            },
            {
                title: 'ទទួលគ្រប់ចំនួន',
                value: 'closable',
                icon: 'mdi-check-circle-outline',
                color: 'indigo'
            },
            {
                title: 'លុប',
                value: 'deleted',
                icon: 'mdi-delete-variant',
                color: 'red'
            },
            {
                title: 'ត្រួតពិនិត្យរួច',
                value: 'closed',
                icon: 'mdi-archive-check',
                color: 'green'
            }
        ];
        const statusMap = useState<any>('entryStatusMap', () => {
            return {}
        })
        statuses.forEach(status => {
            statusMap.value[status.value] = status
        })
        return statuses;
    }
    const detailStatuses = () => {

        const statuses: any[] = [
            {
                title: 'នៅជាង',
                value: 'in_progress',
                icon: 'mdi-account-hard-hat',
                color: ''
            },

            {
                title: 'ទទួលរួច',
                value: 'finished',
                icon: 'mdi-check-circle-outline',
                color: 'green'
            },
            {
                title: 'បង្កក់',
                value: 'frozen',
                icon: 'mdi-snowflake',
                color: 'grey'
            },
            {
                title: 'លុប',
                value: 'deleted',
                icon: 'mdi-delete-circle',
                color: 'red'
            }
        ];
        const statusMap = useState<any>('detailStatusMap', () => {
            return {}
        })
        statuses.forEach(status => {
            statusMap.value[status.value] = status
        })
        return statuses;
    }


    const list = async (filter: any): Promise<PaginatedData<any>> => {
        if (filter.jewellerIds && filter.jewellerIds.length) {
            filter.jewellerIds = filter.jewellerIds.join(',');
        }
        return await useAuthFetch<PaginatedData<any>>('/api/entry/list', {
            params: filter
        });
    };
    const listStatement = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/entry/statement/list', {
            params: filter
        });
    };
    const listByCastId = async (castId: number): Promise<any> => {
        return await useAuthFetch<any>('/api/entry/list/by_cast_id', {
            params: {
                cast_id: castId,
            }
        });
    };
    const listByCastDate = async (castDate: string): Promise<any> => {
        return await useAuthFetch<any>('/api/entry/list/by_cast_date', {
            params: {
                cast_date: castDate,
            }
        });
    };
    const detail = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry/detail', {
            params: filter
        });
    };
    const detailList = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/entry/detail/list', {
            params: filter
        });
    };
    const materialNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry/material_note', {
            params: filter
        });
    };
    const findById = async (filter: { entryId: number }): Promise<any> => {
        return await useAuthFetch<any>('/api/entry/find_by_id', {
            params: filter
        });
    };
    const countByJewellerId = async (): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry/count_by_jeweller_id');
    };
    const stoneNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry/stone_note', {
            params: filter
        });
    };
    const entryJewellers = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry/jeweller', {
            params: filter,
        });
    };
    const entryNotes = async (filter: { entryId: number }): Promise<any[]> => {
        return await useAuthFetch<any[]>('/api/entry/notes_by_entry_id', {
            params: filter,
        });
    };
    const upsertStone = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/stone_note', {body, method: 'put'});
    };
    const upsertMaterial = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/material_note', {body, method: 'put'});
    };
    const upsertDetail = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/detail/upsert', {body, method: 'put'});
    };
    const upsertComplement = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/detail/upsert_complement', {body, method: 'put'});
    };
    const add = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'post'});
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/entry', {body, method: 'put'});
    };
    const upsertJeweller = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/jeweller', {body, method: 'put'});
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
        return await useAuthFetch<any>('/api/entry/detail/toggle_finish', {body, method: 'patch'});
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
        return await useAuthFetch<any>('/api/entry/detail/toggle_freeze', {body, method: 'patch'});
    };
    const modifyDetailWeighSpare = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/detail/modify_weight_spare', {body, method: 'patch'});
    };
    const toggleCloseProgress = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/toggle_close_progress', {body, method: 'patch'});
    };
    const createStatement = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/statement/create', {body, method: 'post'});
    };
    const upsertStatement = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/statement/update', {body, method: 'put'});
    };
    const findStatementById = async (filter?: { id?: number }): Promise<any> => {
        return await useAuthFetch<any>('/api/entry/statement/find_by_id', {
            params: filter
        });
    };
    const fetchAllInfoById = async (id: any): Promise<EntryData> => {
        try {
            const [details, info, materials, stones] = await Promise.all([
                useAuthFetch('/api/entry/detail', {params: {entryId: id}}),
                useAuthFetch(`/api/entry/find_by_id`, {params: {entryId: id}}),
                useAuthFetch(`/api/entry/material_note`, {params: {entryId: id}}),
                useAuthFetch(`/api/entry/stone_note`, {params: {entryId: id}})
            ]);
            return {
                detail: info,
                materials: materials,
                stones: stones,
                items: details
            };
        } catch (e) {
            console.error("Fetch failed:", e);
            return {
                detail: {},
                materials: [],
                stones: [],
                items: []
            };
        }
    };

    return ({
        entryStatuses,
        detailStatuses,
        list,
        listStatement,
        listByCastId,
        listByCastDate,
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
        upsertComplement,
        add,
        createStatement,
        upsertStatement,
        findStatementById,
        fetchAllInfoById,
    });
}