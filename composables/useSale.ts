import type {PaginatedData} from "~/types/pagination";

export const useSale = () => {
    const invoiceList = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/sale/list', {key: 'sale', params: filter});
    }
    return {
        invoiceList,
    }
}