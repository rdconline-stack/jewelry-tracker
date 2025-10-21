import type {PaginatedData} from "~/types/pagination";

export const useMaterial = () => {
    const list = async (forceFetch: boolean = false) => {
        const materials = useState<any[]>('materials');
        if (!materials.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/material', {key: 'materials'});
            const setColor = (code: any) => {
                // not use color code because easy to use with vuetify
                switch (code) {
                    case 'K' : {
                        return 'orange-darken-4'
                    }
                    case 'KW' : {
                        return 'orange-darken-1'
                    }
                    case 'S': {
                        return 'blue-grey-lighten-3'
                    }
                    default: {
                        return ''
                    }
                }
            }
            // @ts-ignore
            materials.value = (data || []).map(m => {
                m.color = setColor(m.code)
                m.title = m.code + ' - ' + m.name;
                return m;
            });
            materials.value = materials.value.sort((a, b) => a.code.localeCompare(b.code));
        }
        const materialMap = useState<any>('materialMap', () => {
            return {}
        });
        materials.value.forEach((l: any) => {
            materialMap.value[l.id] = l;
            materialMap.value[l.code] = l;
        })
        return materials;
    };
    const upsertHolder = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory/holder', {body, method: 'put'});
    }
    const upsertHolderStock = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory/material', {body, method: 'put'});
    }
    const createTransferMaterial = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory/material/transfer', {body, method: 'post'});
    }
    const upsertMaterialStock = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory/material/stock', {body, method: 'put'});
    }
    const upsertMaterialCategory = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory/material/category', {body, method: 'put'});
    }
    const updateTransfer = async (body: any) => {
        return await useAuthFetch<any>('/api/inventory/material/transfer', {body, method: 'patch'});
    }
    const listHolder = async (forceFetch: boolean = false) => {
        const holders = useState<any[]>('holders', () => {
            return []
        });
        if (!holders.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/inventory/holder', {key: 'holders'});
            holders.value = (data || []).map((m: any) => {
                return m;
            })
        }
        const holderMap = useState<any>('holderMap', () => {
            return {}
        });
        holders.value.forEach((h: any) => {
            holderMap.value[h.userId] = h;
        })
        return holders.value;
    };

    const map = async () => {
        const materialMap = useState<any>('materialMap');
        if (!materialMap.value) {
            materialMap.value = {};
            await list();
        }
        return materialMap;
    };
    const listTransactionMaterial = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/inventory/material/transaction', {
            params: filter
        });
    };
    const listMaterialTransfer = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<PaginatedData<any>>('/api/inventory/material/transfer/list', {
            params: filter
        });
    };
    const listCategory = async (forceFetch: boolean = true) => {
        const materialCategories = useState<any[]>('materialCategory');
        if (!materialCategories.value || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/inventory/material/category', {key: 'materialCategory'});
            materialCategories.value = (data || []).map((m: any) => {
                return m;
            })
        }
        const materialInventoryMap = useState<any>('materialCategoryMap', () => {
            return {}
        });
        materialCategories.value.forEach((h: any) => {
            materialInventoryMap.value[h.id] = h;
        });
        return materialCategories;
    }
    const categoryCategoryMap = async () => {
        const materialCategoryMap = useState<any>('materialCategoryMap', () => {
            return null
        });
        if (!materialCategoryMap.value) {
            materialCategoryMap.value = {};
            await listCategory();
        }
        return materialCategoryMap;
    }

    const listInventoryMaterial = async (forceFetch: Boolean = true, params: any) => {
        const materialInventories = useState<any>('materialInventories');
        if (forceFetch) {
            materialInventories.value = await useAuthFetch<any[]>('/api/inventory/material', {
                key: 'materialInventories',
                params: params
            });
        }
        const materialInventoryMap = useState<any>('materialInventoryMap', () => {
            return {}
        });
        // materialInventories.value.forEach((h: any) => {
        //     materialInventoryMap.value[h.id] = h;
        // });
        return materialInventories.value;
    }
    const inventoryMaterialMap = async () => {
        const inventoryMaterialMap = useState<any>('materialInventoryMap');
        if (!inventoryMaterialMap.value) {
            inventoryMaterialMap.value = {};
            await list();
        }
        return inventoryMaterialMap.value;
    };

    const updateExchangeRate = async (body: any) => {
        return await useAuthFetch<any>('/api/pos/material/exchange/update_rate', {body, method: 'put'});
    }
    const listExchangeHistory = async (code: string) => {
        return await useAuthFetch<any>('/api/pos/material/exchange/history_material_code', {
            params: {
                materialCode: code,
                method: 'GET'
            }
        })
    }
    return ({
        list,
        listHolder,
        upsertHolder,
        upsertHolderStock,
        upsertMaterialStock,
        updateTransfer,
        createTransferMaterial,
        listInventoryMaterial,
        listTransactionMaterial,
        listCategory,
        listMaterialTransfer,
        map,
        inventoryMaterialMap,
        categoryCategoryMap,
        upsertMaterialCategory,

        updateExchangeRate,
        listExchangeHistory,
    });
}