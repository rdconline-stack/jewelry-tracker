export const useCustomer = () => {
    const list = async (forceFetch: boolean = false) => {
        const customers = useState<any[]>('customers');
        const customerMap = useState<any>('customerMap', () => {
            return {}
        });
        if (!customers.value || !customerMap.value || customers.value.length == 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/customer', {
                key: 'customers'
            });
            // @ts-ignore
            customers.value = (data || []);
        }
        customers.value.forEach(l => {
            customerMap.value[l.id] = l;
        })
        return customers;
    };
    const groupList = async (forceFetch: boolean = false, isActive?: boolean) => {
        const groups = useState<any[]>('customerGroups', () => {
            return []
        });
        if (!groups.value || groups.value.length === 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/customer_group', {key: 'customerGroups'});
            // @ts-ignore
            groups.value = (data || []);
            if (isActive) {
                groups.value = groups.value.filter((group: any) => group.isActive);
            }
        }
        const customerGroupMap = useState<any>('customerGroupMap', () => {
            return {}
        });
        groups.value.forEach(l => {
            customerGroupMap.value[l.code] = l;
        })
        return groups.value;
    };

    const findById = (id: number) => {
        const customers = useState<any[]>('customers');
        if (customers.value && customers.value.length > 0) {
            return customers.value.find((l) => l.id === id);
        }
        return {};
    }
    const map = async () => {
        const customerMap = useState<any>('customerMap', () => {
            return {}
        });
        if (!customerMap.value) {
            customerMap.value = {};
            await list();
        }
        return customerMap;
    };
    const groupMap = async () => {
        const customerGroupMap = useState<any>('customerGroupMap');
        if (!customerGroupMap.value) {
            customerGroupMap.value = {};
            await list();
        }
        return customerGroupMap;
    };
    const updatePaymentStatus = async (body: any) => {
        return await useAuthFetch<any[]>('/api/customer/update/payment_status', {
            body,
            method: 'PATCH',
        })
    }

    const createCustomer = async (body: any) => {
        return await useAuthFetch<any>('/api/customer/create', {
            body,
            method: 'POST',
        })
    }
    const updateInfo = async (body: any) => {
        return await useAuthFetch<any>('/api/customer/update/info', {
            body,
            method: 'put',
        })
    }

    const createGroup = async (body: any) => {
        return await useAuthFetch<any>('/api/customer/create/group', {body, method: 'POST'})
    }
    const updateGroup = async (body: any) => {
        return await useAuthFetch<any>('/api/customer/update/group', {
            body,
            method: 'put',
        })
    }


    const getGroupAndCustomer = async () => {
        const [group, customer] = await Promise.all([
            useAuthFetch<any[]>('/api/customer_group', {}),
            useAuthFetch<any[]>('/api/customer', {}),
        ])
        return {
            group,
            customer
        }
    }
    return ({
        list,
        map,
        groupList,
        groupMap,
        findById,
        updatePaymentStatus,
        createCustomer,
        updateInfo,
        createGroup, updateGroup,
        getGroupAndCustomer
    });
}