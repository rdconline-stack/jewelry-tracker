import type {AcceptItem, WaxSubmit} from "~/types/cast";
import type {PaginatedData} from "~/types/pagination";

interface CastData {
    info: any,
    details: any
}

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

    const productStep = () => {
        const map = useState<any>('ProductionStepMap', () => {
            return {}
        })
        const steps = [
            {
                icon: 'mdi-delete-forever',
                value: 'CANCELLED'
            },
            {
                icon: 'mdi-waves-arrow-up',
                value: 'CLEANING'
            },
            {
                icon: 'mdi-broom',
                value: 'WAX_CLEANING'
            },
            {
                icon: 'mdi-printer-3d-nozzle-outline',
                value: 'PRINTING'
            },
            {
                icon: 'mdi-fireplace',
                value: 'CASTING'
            },
            {
                icon: 'mdi-merge',
                value: 'ASSEMBLY'
            },
            {
                icon: 'mdi-checkbox-marked-circle-plus-outline',
                value: 'MERGED'
            },
            {
                icon: 'mdi-alert-rhombus',
                value: 'BROKEN'
            },
            {
                icon: '',
                value: 'WAX_PREPARING'
            },
            {
                icon: 'mdi-countertop',
                value: 'DESIGNING'
            },
            {
                icon: 'mdi-check-decagram-outline',
                value: 'FINISHED'
            }
        ];
        steps.forEach(s => {
            map.value[s.value] = s
        })
        return steps;
    }
    const listCast = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/cast/list', {key: 'cast', params: filter});
    }
    const listCastTrack = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/cast/track', {key: 'cast', params: filter});
    }
    const listCastedDaily = async (filter: any) => {
        return await useAuthFetch<any>('/api/cast/detail/list_cast_daily', {key: 'cast', params: filter});
    }
    const listCastedMonthly = async (filter: any) => {
        return await useAuthFetch<any>('/api/cast/detail/list_cast_monthly', {key: 'cast', params: filter});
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
    const assignHandler = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/update/assign_handler', {body, method: 'put'});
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
    const infoById = async (castId: number) => {
        try {
            const {data} = await useAsyncData<CastData>(`cast-information-${castId}`, async () => {
                const [info, details] = await Promise.all([
                    $fetch('/api/cast/find_by_cast_id', {
                        key: 'cast_info',
                        params: {castId}
                    }),
                    $fetch('/api/cast/detail_by_cast_id', {
                        key: 'cast_details',
                        params: {castId}
                    })
                ]);
                return {info, details};
            });

            return {
                info: data.value?.info.data ?? null,
                details: data.value?.details.data ?? null,
            };
        } catch (err) {
            console.error('Failed to fetch cast data:', err);
            return {
                info: null,
                details: null,
            };
        }
    };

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
        return await useAuthFetch<any>('/api/cast/modify_weight', {body, method: 'patch'});
    }
    const closableCast = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/close_cast', {body, method: 'patch'});
    }
    const modifyAfterBurnWeightDebris = async (body: any) => {
        return await useAuthFetch<any>('/api/cast/burned/modify_daily_data', {body, method: 'patch'});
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
        assignHandler,
        acceptCast,
        deleteCast,
        backward,
        submitDetail,
        backwardDetail,
        upsertRemnant,
        closableCast,
        modifyWeightDebris,
        modifyAfterBurnWeightDebris,
        upsertDetail,
        edit,
        productStep,
        listCastedDaily,
        listCastedMonthly,
        infoById
    })
}
