export const useStone =  () => {
    const list = async (forceFetch: boolean = false) => {
        const stoneTypes = useState<any[]>('stoneTypes');
        if(!stoneTypes.value || forceFetch){
            const data = await useAuthFetch<any[]>('/api/stone/type', {key: 'stone_type'});
            // @ts-ignore
            stoneTypes.value = (data ?? []);
        }
        const stoneMap = useState<any>('stoneMap', () => { return {}});
        stoneTypes.value.forEach(l => {
            stoneMap.value[l.id] = l;
        })
        return stoneTypes;
    }
    const listShape = async (forceFetch: boolean = false) => {
        const shapes = useState<any[]>('stoneShape');
        if(!shapes.value || forceFetch){
            const data = await useAuthFetch<any[]>('/api/stone/shape', {key: 'stone_shape'});
            // @ts-ignore
            shapes.value = (data ?? []);
        }
        const shapeMap = useState<any>('shapeMap', () => { return {}});
        shapes.value.forEach(l => {
            shapeMap.value[l.shapeName] = l;
        })
        return shapes;
    }
    const listSizeChart = async () => {
        const sizeCharts = useState<any[]>('sizeChart');
        if(!sizeCharts.value){
            const data = await useAuthFetch<any[]>('/api/stone/size_chart', {key: 'size_chart'});
            sizeCharts.value  = (data ?? []);
        }
        return sizeCharts.value;
    }
    const upsertSizeChart = async (body: {typeId: number, shapeName: string, width: number, length: number, weightCt: number}) => {
        return await useAuthFetch<any[]>('/api/stone/size_chart',
            {
                key: 'size_chart',
                body,
                method: 'put'
            });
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
        listShape,
        listSizeChart,
        map,
        upsertSizeChart
    });
}