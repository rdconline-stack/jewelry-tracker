export const useSampleInvoice = () => {
    const list = async (filter: any) => {
        return await useAuthFetch('/api/sample_invoice/list', {
            params: filter
        });
    }
    const create = async (body: any) => {
        return await useAuthFetch('/api/sample_invoice/create', {
            method: 'POST',
            body
        });
    }
    const update = async (body: any) => {
        return await useAuthFetch('/api/sample_invoice/update', {
            method: 'PATCH',
            body
        })
    }
    return {create, list, update};
}