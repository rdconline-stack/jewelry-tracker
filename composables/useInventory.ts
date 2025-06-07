import type {InventoryCategory, InventoryType} from "~/types/inventory";
import type {PaginatedData} from "~/types/pagination";

export const useInventory = () => {
    const category = async () => {
        const categories = useState<any>('inventoryCategories');
        const categoryMap = useState<any>('categoryMapInventoryProduct', () => {
            return {}
        });
        categories.value = await useAuthFetch<InventoryCategory[]>(
            '/api/inventory/category/list',
            {key: 'inventory'}
        );
        categories.value.forEach((c: InventoryCategory) => {
            categoryMap.value[c.id] = c;
        })
        return categories.value;
    }
    const jewelryHolder = async () => {
        const holders = useState<any>('jewelryHolders');
        holders.value = (await useAuthFetch<any[]>(
            '/api/inventory/holder/jewelry',
            {key: 'inventory_jewelry_holder'}
        ) || []).map((h: any) => {
            return {
                ...h,
                fullname: `${h.firstname || 'Not'} ${h.lastname || 'Found'}`
            }
        });
        return holders.value;
    }
    const jewelries = async (params: any) => {
        const jewelries = ref<any>({});
        jewelries.value = (await useAuthFetch<PaginatedData<any>>(
            '/api/inventory/jewelry/list',
            {key: 'inventory_jewelry_list', params}
        ) || {});
        return jewelries.value;
    }


    const type = async () => {
        const types = useState<any>('inventoryTypes');
        const typeMap = useState<any>('typeMapInventoryProduct', () => {
            return {}
        });
        types.value = await useAuthFetch<InventoryType[]>(
            '/api/inventory/type/list',
            {key: 'inventory'}
        );
        types.value.forEach((t: InventoryType) => {
            typeMap.value[t.id] = t
        })
        return types.value;
    }


    const list = async (filter: any) => {
        return await useAuthFetch<PaginatedData<any>[]>(
            '/api/inventory/item/list',
            {key: 'inventory', params: filter}
        );
    }
    const movementStock = async (filter: any) => {
        return await useAuthFetch<PaginatedData<any>[]>(
            '/api/inventory/jewelry/movement',
            {key: 'jewelry', params: filter}
        );
    }
    const upsert = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/inventory/item/upsert',
            {body, method: 'put'}
        );
    };
    const findById = async (filter: { id: number }): Promise<any> => {
        return await useAuthFetch<any>(
            '/api/inventory/item/find_by_id',
            {
                params: filter
            }
        );
    };
    const movementById = async (filter: any): Promise<any> => {
        return await useAuthFetch<any>(
            '/api/inventory/item/movement_by_id',
            {
                params: filter
            }
        );
    };

    const upsertMovement = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/inventory/jewelry/movement',
            {body, method: 'put'}
        );
    };


    const importStock = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/inventory/item/import',
            {body, method: 'put'}
        );
    };
    return {
        upsert,
        category,
        type,
        list,
        findById,
        importStock,
        movementById,
        jewelryHolder,
        jewelries,
        movementStock,
        upsertMovement
    }
}