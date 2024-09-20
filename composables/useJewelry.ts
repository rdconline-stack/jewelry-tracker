import type {PaginatedData} from "~/types/pagination";

export const useJewelry = () => {
    const types = [
        {value: false, title: 'គ្រឿងជួសជុល'},
        {value: true, title: 'គ្រឿងផលិត'}
    ];
    const listObtainableToCast = async (filter: any) => {
        return await useAuthFetch('/api/jewelry/available_for_casting', {key: 'availableForCasting', params: filter});
    }
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        // @ts-ignore
        return await useAuthFetch<PaginatedData<any>>('/api/jewelry_list', {
            params: filter
        });
    };
    const cancel = async (body: any): Promise<any> => {
        // @ts-ignore
        return await useAuthFetch<any>('/api/jewelry/cancel', {
            method: 'PATCH',
            body
        });
    };
    const categories = async (forceFetch: boolean = false) => {
        const categories = useState<any[]>('jewelryCategories');
        if (!categories.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/category', {key: 'jewelryCategories'});
            // @ts-ignore
            categories.value = (data || []).map(c => {
                return {
                    ...c,
                    title: `${c.code} - ${c.description}`
                }
            });
        }
        const categoryMap = useState<any>('jewelryCategoryMap', () => {
            return {}
        });
        categories.value.forEach(l => {
            categoryMap.value[l.id] = l;
            categoryMap.value[l.code] = l;
        })
        return categories;
    };
    const upsert = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'put'});
    };
    const historyById = async (id: number) => await useAuthFetch<any>('/api/jewelry/timeline', {
        params: {
            jewelryId: id
        }
    });
    return ({
        types,
        categories,
        categoryMap: useState<any[]>('jewelryCategories'),
        list,
        listObtainableToCast,
        upsert,
        historyById,
        cancel
    });
}