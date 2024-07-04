import type {CastDetail, ListCast, WaxSubmit} from "~/types/cast";
import type {PaginatedData} from "~/types/pagination";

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
    const create = async (body: WaxSubmit) => {
        return await useAuthFetch<any>('/api/cast/create', {body, method: 'post'});
    }
    return ({
        create,
        listEstimate,
        listCast,
        listDetailById
    })
}