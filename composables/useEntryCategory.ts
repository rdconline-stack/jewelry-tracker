export const useEntryCategoryMap = async () => {
    const {data: entryCategory} = await useFetch<any>('/api/entry-category');
    const map: any = {};
    if (entryCategory.value){
        entryCategory.value.map((e: any) => {
            map[e.id] = e
        })
        return map;
    }
    return null;
}
export const useEntryCategory = () => {
    const list = async (forceFetch: boolean = false) => {
        const entryCategories = useState<any[]>('entryCategories');
        if(!entryCategories.value || forceFetch){
            const data= await useAuthFetch<any[]>('/api/entry_category', {key: 'entry_categories'});
            // @ts-ignore
            entryCategories.value = (data ?? []);
        }
        const entryCategoryMap = useState<any>('entryCategoryMap', () => { return {}});
        entryCategories.value.forEach(l => {
            entryCategoryMap.value[l.id] = l;
        })
        return entryCategories;
    };
    const map = async () => {
        const map = useState<any>('entryCategoryMap');
        if(!map.value) {
            map.value = {};
            await list();
        }
        return map;
    };
    const upsert = async (body: any) => {
        return await useAuthFetch<any>('/api/entry_category', {body, method: 'put'});
    };
    return ({
        list,
        map,
        upsert
    });
}