export const useEntryCategoryMap = async () => {
    const {data: entryCategory} = await useFetch('/api/entry-category');
    const map: any = {};
    if (entryCategory.value){
        entryCategory.value.map((e: any) => {
            map[e.id] = e
        })
        return map;
    }
    return null;
}