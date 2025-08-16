export const useEntryCategory = () => {
    const list = async (forceFetch: boolean = false, filter?: any) => {
        const entryCategories = useState<any[]>('entryCategories', () => {
            return []
        });
        if (!entryCategories.value || entryCategories.value.length === 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/entry/category', {key: 'entry_categories', params: filter});
            // @ts-ignore
            entryCategories.value = (data ?? []);
        }
        const entryCategoryMap = useState<any>('entryCategoryMap', () => {
            return {}
        });
        (entryCategories.value ?? []).forEach(l => {
            entryCategoryMap.value[l.id] = l;
        })
        return entryCategories.value;
    };
    const map = async () => {
        const map = useState<any>('entryCategoryMap');
        if (!map.value) {
            map.value = {};
            await list();
        }
        return map;
    };
    const upsert = async (body: any) => {
        return await useAuthFetch<any>('/api/entry/category', {body, method: 'put'});
    };
    return ({
        list,
        map,
        upsert
    });
}