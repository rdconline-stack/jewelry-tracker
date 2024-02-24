export const useMaterial = () => {
    const list = async (forceFetch: boolean = false) => {
        const materials = useState<any[]>('materials');
        if(!materials.value || forceFetch){
            const data= await useAuthFetch<any[]>('/api/material', {key: 'materials'});
            // @ts-ignore
            materials.value = (data || []).map(m => {
                m.title = m.code + ' - ' + m.name;
                return m;
            });
        }
        const materialMap = useState<any>('materialMap', () => { return {}});
        materials.value.forEach(l => {
            materialMap.value[l.id] = l;
        })
        return materials;
    };
    const map = async () => {
        const materialMap = useState<any>('materialMap');
        if(!materialMap.value) {
            materialMap.value = {};
            await list();
        }
        return materialMap;
    };
    return ({
        list,
        map
    });
}