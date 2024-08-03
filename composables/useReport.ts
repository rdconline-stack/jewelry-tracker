export const useReport = () => {
    const entryActive = async () => await useAuthFetch('/api/report/dashboard/entry_active');
    const byJewelry = async () => await useAuthFetch('/api/report/dashboard/by_jewelry');
    const weightStaff = async () => await useAuthFetch('/api/report/dashboard/weight_by_staff');
    const serviceJeweller = async () => await useAuthFetch('/api/report/service/jeweller');
    return ({
        entryActive,
        byJewelry,
        weightStaff,
        serviceJeweller
    })
}