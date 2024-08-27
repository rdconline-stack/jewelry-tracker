export const useReport = () => {
    const entryActive = async () => await useAuthFetch('/api/report/dashboard/entry_active');
    const byJewelry = async () => await useAuthFetch('/api/report/dashboard/by_jewelry');
    const weightStaff = async () => await useAuthFetch('/api/report/dashboard/weight_by_staff');
    const serviceJeweller = async (filter: any) => {
        return await useAuthFetch('/api/report/service/jeweller', {params: filter});
    }
    const serviceEntry = async (filter: any) => {
        return await useAuthFetch('/api/report/service/entry', {params: filter});
    }
    const manufacturingStages = async () => await useAuthFetch('/api/report/manufacturing/staging');
    const manufacturingUnfinished = async () => await useAuthFetch('/api/report/manufacturing/unfinished');
    return ({
        entryActive,
        byJewelry,
        weightStaff,
        serviceJeweller,
        serviceEntry,
        manufacturingStages,
        manufacturingUnfinished,
    })
}