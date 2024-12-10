import type {PaginatedData} from "~/types/pagination";

export const useReport = () => {
    const entryActive = async () => await useAuthFetch('/api/report/dashboard/entry_active');
    const byJewelry = async () => await useAuthFetch('/api/report/dashboard/by_jewelry');
    const weightStaff = async () => await useAuthFetch('/api/report/dashboard/weight_by_staff');
    const serviceJewellerLoss = async (filter: any) => {
        return await useAuthFetch('/api/report/service/jeweller_loss', {params: filter});
    }
    const serviceEntry = async (filter: any) => {
        return await useAuthFetch('/api/report/service/entry', {params: filter});
    }
    const lossEntryDetail = async (filter: any) => {
        return await useAuthFetch('/api/report/service/entry_detail_loss', {params: filter});
    }
    const lossEntry = async (filter: any) => {
        return await useAuthFetch('/api/report/service/entry_loss', {params: filter});
    }
    const manufacturingStages = async () => await useAuthFetch('/api/report/manufacturing/staging');
    const manufacturingUnfinished = async () => await useAuthFetch('/api/report/manufacturing/unfinished');
    const entryUnfinished = async () => await useAuthFetch('/api/report/entry/unfinished');
    const entryInProgress = async () => await useAuthFetch('/api/report/entry/detail_in_progress');
    const manufacturingDailyTrackingCount = async (filter: any) => await useAuthFetch('/api/report/manufacturing/tracking_daily_count', {params: filter});
    const lossCastDaily = async (filter: any) => await useAuthFetch('/api/report/cast/loss', {params: filter});

    const jewelryStock = async () => await useAuthFetch('/api/report/jewelry/list_stock');


    const entryDetail = async (filter: any): Promise<PaginatedData<any>> => {
        if (filter.jewellerIds && filter.jewellerIds.length) {
            filter.jewellerIds = filter.jewellerIds.join(',');
        }
        return await useAuthFetch<PaginatedData<any>>('/api/report/service/entry_detail_loss', {
            params: filter
        });
    };

    return ({
        entryActive,
        byJewelry,
        weightStaff,
        serviceJewellerLoss,
        serviceEntry,
        lossEntry,
        manufacturingStages,
        lossEntryDetail,
        manufacturingUnfinished,
        manufacturingDailyTrackingCount,
        lossCastDaily,
        entryInProgress,
        entryUnfinished,
        jewelryStock,
        entryDetail
    })
}