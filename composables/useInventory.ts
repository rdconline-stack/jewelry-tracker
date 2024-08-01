import type {InventoryCategory, InventoryType, Product} from "~/types/inventory";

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
        return await useAuthFetch<Product[]>(
            '/api/inventory/item/list',
            {key: 'inventory', params: filter}
        );
    }
    const add = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/inventory/item/create',
            {body, method: 'post'}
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
    const movementById = async (filter: { id: number }): Promise<any> => {
        return await useAuthFetch<any>(
            '/api/inventory/item/movement_by_id',
            {
                params: filter
            }
        );
    };
    const edit = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/inventory/item/edit',
            {body, method: 'put'}
        );
    }
    const importStock = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/inventory/item/import',
            {body, method: 'put'}
        );
    };
    return {
        add,
        category,
        type,
        list,
        findById,
        edit,
        importStock,
        movementById
    }
}