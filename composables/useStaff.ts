export const useStaff = () => {
    const list = async (forceFetch: boolean = false) => {
        const staffs = useState<any[]>('staffs', () => {
            return []
        });
        if (!staffs.value || staffs.value.length == 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/staff', {key: 'staff', params: {org: 'JW'}});
            // @ts-ignore
            staffs.value = (data ?? []);
        }
        const staffMap = useState<any>('staffMap', () => {

            return {}
        });
        staffs.value.forEach(staff => {
            staffMap.value[staff.id] = staff;
        })
        return staffs;
    };
    const listV2 = async () => {
        const staffList = useState<any[]>('staffV2', () => {
            return []
        });
        const data = await useAuthFetch<any[]>('/api/staff/v2.list',);
        // @ts-ignore
        staffList.value = (data ?? []);
        return staffList.value;
    };
    const map = async () => {
        const map = useState<any>('staffMap', () => {
            return null
        });
        if (!map.value) {
            map.value = {};
            await list(true);
        }
        return map;
    };
    const positionList = async (forceFetch: boolean = false) => {
        const positions = useState<any[]>('staffPositions');
        if (!(positions.value && positions.value.length) || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/staff/position', {key: 'staffPosition', params: {org: 'JW'}});
            // @ts-ignore
            positions.value = (data ?? []);
        }
        const positionMap = useState<any>('staffPositionMap', () => {
            return {}
        });
        positions.value.forEach(l => {
            positionMap.value[l.id] = l;
            positionMap.value[l.code] = l;
        })
        return positions;
    };
    const positionMap = () => {
        const map = useState<any>('staffPositionMap');
        if (!map.value) {
            map.value = {};
            positionList();
        }
        return map;
    };
    return ({
        list,
        listV2,
        map,
        positionList,
        positionMap
    });
}