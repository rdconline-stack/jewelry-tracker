import type {CastDetail} from "~/types/cast";

export const useCast = () => {
    const listCast = async (forceFetch: boolean = false) => {
        const casts = useState<any[]>('castList');
        if (!casts.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/cast/list', {key: 'cast'});
            casts.value = (data ?? []);
        }
        return casts.value;
    }
    const listEstimate = async (forceFetch: boolean = false) => {
        const estimates = useState<any[]>('castEstimate');
        if (!estimates.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/cast/weight_estimate', {key: 'weight_estimate'});
            estimates.value = (data ?? []);
        }
        return estimates.value;
    }
    const listDetailById = async (forceFetch: boolean = true) => {
        const lists = ref<CastDetail[]>([]);
        const data  = await useAuthFetch<any[]>('/api/cast/detail_by_cast_id', {key: 'cast_detail_by_cast_id'});
        lists.value = data;
        return lists.value;
    }
    return ({
        listEstimate,
        listCast,
        listDetailById
    })
}