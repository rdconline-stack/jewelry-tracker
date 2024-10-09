import type {AcceptItem, WaxSubmit} from "~/types/cast";
import type {PaginatedData} from "~/types/pagination";

const productStatues = [
    'CANCELLED',
    'CLEANING',
    'WAX_CLEANING',
    'PRINTING',
    'CASTING',
    'ASSEMBLY',
    'MERGED',
    'BROKEN',
    'WAX_PREPARING',
    'DESIGNING',
    'FINISHED'
]

export const useCast = () => {
    const listCast = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/cast/list', {key: 'cast', params: filter});
    }
    const listEstimate = async (forceFetch: boolean = false) => {
        const estimates = useState<any[]>('castEstimate');
        if (!estimates.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/cast/weight_estimate', {key: 'weight_estimate'});
            estimates.value = (data ?? []);
        }
        return estimates.value;
    }
    const listDetailById = async (castId: number) => {
        return await useAuthFetch<any[]>('/api/cast/detail_by_cast_id', {
            key: 'cast_detail_by_cast_id',
            params: {
                castId
            }
        });
    }
    const listRemnantById = async (castId: number) => {
        return await useAuthFetch<any[]>('/api/cast/remnant_by_cast_id', {
            key: 'cast_detail_by_cast_id',
            params: {
                castId
            }
        });
    }
    const upsertRemnant = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/remnant_upsert', {body, method: 'put'});
    }
    const listDetail = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/cast/detail', {key: 'cast', params: filter});
    }
    const findById = async (castId: number) => {
        return await useAuthFetch<any[]>('/api/cast/find_by_cast_id', {
            key: 'cast_detail_by_cast_id',
            params: {
                castId
            }
        });
    }
    const trackDetailById = async (castId: number) => {
        return await useAuthFetch<any[]>('/api/cast/track_detail_by_cast_id', {
            key: 'cast_detail_by_cast_id',
            params: {
                castId
            }
        });
    }
    const create = async (body: WaxSubmit) => {
        return await useAuthFetch<any>('/api/cast/create', {body, method: 'post'});
    }
    const acceptCast = async (body: AcceptItem) => {
        return await useAuthFetch<any>('/api/cast/accept_cast', {body, method: 'put'});
    }
    const submitDetail = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/detail_submit', {body, method: 'put'});
    }
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/edit', {body, method: 'put'});
    }
    const upsertDetail = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/upsert_detail', {body, method: 'put'});
    }
    const deleteCast = async (id: number) => {
        return await useAuthFetch<any>('/api/cast/delete', {body: {id}, method: 'patch'});
    }
    const backward = async (id: number) => {
        return await useAuthFetch<any>('/api/cast/backward', {body: {id}, method: 'patch'});
    }
    const backwardDetail = async (id: number) => {
        return await useAuthFetch<any>('/api/cast/detail_backward', {body: {id}, method: 'patch'});
    }
    const modifyWeightDebris = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/modify_weight_debris', {body, method: 'patch'});
    }
    const closableCast = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/close_cast', {body, method: 'patch'});
    }
    return ({
        create,
        listEstimate,
        listCast,
        listDetailById,
        listRemnantById,
        listDetail,
        findById,
        trackDetailById,
        acceptCast,
        deleteCast,
        backward,
        submitDetail,
        backwardDetail,
        upsertRemnant,
        closableCast,
        modifyWeightDebris,
        upsertDetail,
        edit
    })
}