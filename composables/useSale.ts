import type {PaginatedData} from "~/types/pagination";

export const useSale = () => {
    const invoiceList = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/sale/list', {key: 'sale', params: filter});
    }
    const invoiceDetail = async (invoiceNumber: string) => {
        return await useAuthFetch<any>('/api/sale/detail', {key: 'sale', params: {invoiceNumber}});
    }
    const createdIncentive = async (body: any) => {
        return await useAuthFetch<any>('/api/sale/incentive/create', {body, method: 'post'});
    }
    const listIncentive = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/sale/incentive/list', {key: 'sale', params: filter});
    }
    const detailIncentiveById = async (id: number) => {
        return await useAuthFetch<any>('/api/sale/incentive/detail', {key: 'sale', params: {id}});
    }
    const updateStatusIncentive = async (body: any) => {
        return await useAuthFetch<any>('/api/sale/incentive/update_status', {body, method: 'patch'});
    }
    const groupUnpaid = async (filter: any) => {
        return await useAuthFetch<any>('/api/sale/group/list_unpaid', {key: 'sale', params: filter});
    }
    return {
        invoiceList,
        invoiceDetail,
        createdIncentive,
        listIncentive,
        detailIncentiveById,
        updateStatusIncentive,
        groupUnpaid
    }
}