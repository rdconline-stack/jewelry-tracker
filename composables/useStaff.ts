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
    const listHandCounts = async () => {
        let list: any = [];
        const {data} = await useAsyncData('staff-count', async () => {
            const [items, counts] = await Promise.all([
                $fetch('/api/staff', {key: 'staff', params: {org: 'JW'}}),
                $fetch('/api/entry/count_by_jeweller_id')
            ])
            return {items, counts}
        })
        if (!data.value?.items || !data.value?.counts) return;
        const arrItems = data.value?.items?.data ?? [];
        const countsJw = data.value?.counts?.data || [];
        const countMap = new Map(countsJw.map(c => [c.jewellerId, c.count]));
        if (arrItems && arrItems.length > 0) {
            list = arrItems.map((item: any) => {
                return {
                    ...item,
                    handed: countMap.get(item.id) ?? 0
                }
            });
        }
        return list;
    }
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
        const positions = useState<any[]>('staffPositions', () => {
            return [];
        });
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
        const map = useState<any>('staffPositionMap', () => {
            return {}
        });
        if (!map.value) {
            map.value = {};
            positionList();
        }
        return map;
    };

    return ({
        list,
        listV2,
        listHandCounts,
        map,
        positionList,
        positionMap
    });
}