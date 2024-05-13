import type {PaginatedData} from "~/types/pagination";

export const useJewelry = () => {
    const types = [
        {value: false, title: 'គ្រឿងជួសជុល'},
        {value: true, title: 'គ្រឿងផលិត'}
    ];
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        // @ts-ignore
        return await useAuthFetch<PaginatedData<any>>('/api/jewelry_list', {
            params: filter
        });
    };
    const categories = async (forceFetch: boolean = false) => {
        const categories = useState<any[]>('categories');
        if(!categories.value || forceFetch){
            const data= await useAuthFetch<any[]>('/api/category', {key: 'categories'});
            // @ts-ignore
            categories.value = (data || []).map(c => {
                return {
                    ...c,
                    title: `${c.code} - ${c.description}`
                }
            });
        }
        const categoryMap = useState<any>('categoryMap', () => { return {}});
        categories.value.forEach(l => {
            categoryMap.value[l.id] = l;
            categoryMap.value[l.code] = l;
        })
        return categories;
    };
    const add = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'post'});
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'put'});
    };
    return ({
        types,
        categories,
        list,
        edit,
        add
    });
}