export const useStone =  () => {
    const list = async (forceFetch: boolean = false) => {
        const stoneTypes = useState<any[]>('stoneTypes');
        if(!stoneTypes.value || forceFetch){
            const data = await useAuthFetch<any[]>('/api/stone_type', {key: 'stone_type'});
            // @ts-ignore
            stoneTypes.value = (data ?? []);
        }
        const stoneMap = useState<any>('stoneMap', () => { return {}});
        stoneTypes.value.forEach(l => {
            stoneMap.value[l.id] = l;
        })
        return stoneTypes;
    }
    const map = async () => {
        const map = useState<any>('stoneMap');
        if (!map.value){
            map.value ={};
            await list();
        }
        return map;
    }
    return ({
        list,
        map
    })
}