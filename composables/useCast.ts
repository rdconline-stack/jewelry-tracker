export const useCast =  () => {
    const listCast = async (forceFetch: boolean = false) => {
        const casts = useState<any[]>('castList');
        if(!casts.value || forceFetch){
            const data = await useAuthFetch<any[]>('/api/cast/list', {key: 'cast'});
            // @ts-ignore
            casts.value = (data ?? []);
        }
        // const stoneMap = useState<any>('stoneMap', () => { return {}});
        // stoneTypes.value.forEach(l => {
        //     stoneMap.value[l.id] = l;
        // })
        return casts.value;
    }
   return({
       listCast
   })
}