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
    const upsertHolder = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory_holder', {body, method: 'put'});
    }
    const listHolder= async (forceFetch: boolean = false) => {
        const holders = useState<any[]>('holders');
        if (!holders.value || forceFetch){
            const data = await  useAuthFetch<any[]>('/api/inventory_holder', {key: 'holders'});
            holders.value = (data  || []).map((m: any) => {
                return m;
            })
        }
        const holderMap = useState<any>('materialMap', () => { return {}});
        holders.value.forEach(h => {
            holderMap.value[h.id] = h;
        })
        return holders;
    }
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
        listHolder,
        upsertHolder,
        map
    });
}