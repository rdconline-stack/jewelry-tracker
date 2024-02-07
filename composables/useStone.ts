export const useStone = async () => {
    const {data: stones} = await useFetch('/api/stone-type');
    const map: any ={};
    if (stones.value?.data){
        stones.value.data.map(s => {
            map[s.id] = s
        })
        return map;
    }
    return null;
}