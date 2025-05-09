export const useSampleInvoice = () => {
    const list = async () => {
        return await useAuthFetch('/api/sample_invoice/list');
    }
    const create = async (body: any) => {
        return await useAuthFetch('/api/sample_invoice/create', {
            method: 'POST',
            body
        });
    }
    return {create, list};
}