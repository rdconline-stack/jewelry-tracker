export const useStaff = () => {
    const list = async (forceFetch: boolean = false) => {
        const staffs = useState<any[]>('staffs');
        if(!staffs.value || forceFetch){
            const data= await useAuthFetch<any[]>('/api/staff', {key: 'staff'});
            // @ts-ignore
            staffs.value = (data ?? []);
        }
        const staffMap = useState<any>('staffMap', () => { return {}});
        staffs.value.forEach(l => {
            staffMap.value[l.id] = l;
        })
        return staffs;
    };
    const groupList = async (forceFetch: boolean = false) => {
        const groups = useState<any[]>('staffGroups');
        if(!(groups.value && groups.value.length) || forceFetch){
            const data= await useAuthFetch<any[]>('/api/staff_group', {key: 'staffGroup'});
            // @ts-ignore
            groups.value = (data ?? []);
        }
        const groupMap = useState<any>('staffGroupMap', () => { return {}});
        groups.value.forEach(l => {
            groupMap.value[l.id] = l;
            groupMap.value[l.code] = l;
        })
        return groups;
    };
    const map = async () => {
        const map = useState<any>('staffMap');
        if(!map.value) {
            map.value = {};
            await list();
        }
        return map;
    };
    const groupMap = async () => {
        const map = useState<any>('staffGroupMap');
        if(!map.value) {
            map.value = {};
            await groupList();
        }
        return map;
    };
    return ({
        list,
        map,
        groupList,
        groupMap
    });
}