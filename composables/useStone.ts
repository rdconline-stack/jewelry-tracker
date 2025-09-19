import type {PaginatedData} from "~/types/pagination";

export const useStone = () => {
    const list = async (forceFetch: boolean = false) => {
        const stoneTypes = useState<any[]>('stoneTypes', () => {
            return []
        });
        if (!stoneTypes.value || stoneTypes.value.length == 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/stone/type', {key: 'stone_type'});
            // @ts-ignore
            stoneTypes.value = (data ?? []);
        }
        const stoneMap = useState<any>('stoneMap', () => {
            return {}
        });
        stoneTypes.value.forEach(l => {
            stoneMap.value[l.id] = l;
        })
        return stoneTypes;
    }
    const listShape = async (forceFetch: boolean = false) => {
        const shapes = useState<any[]>('stoneShape', () => {
            return []
        });
        if (!shapes.value || shapes.value.length === 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/stone/shape', {key: 'stone_shape'});
            // @ts-ignore
            shapes.value = (data ?? []);
        }
        const shapeMap = useState<any>('shapeMap', () => {
            return {}
        });
        const shapeMapById = useState<any>('shapeMapById', () => {
            return {}
        });
        shapes.value.forEach(l => {
            shapeMap.value[l.shapeName] = l;
            shapeMapById.value[l.id] = l;
        })
        return shapes;
    }
    const listSizeChart = async () => {
        const sizeCharts = useState<any[]>('sizeChart');
        if (!sizeCharts.value) {
            const data = await useAuthFetch<any[]>('/api/stone/size_chart', {key: 'size_chart'});
            sizeCharts.value = (data ?? []);
        }
        return sizeCharts.value;
    }
    const listStock = async (force: boolean = false) => {
        const stoneStocks = useState<any[]>('stoneStocks');
        if (!stoneStocks.value || force) {
            const data = await useAuthFetch<any[]>('/api/stone/stock', {key: 'stone_stock'});
            stoneStocks.value = (data ?? []);
        }
        return stoneStocks.value;
    }
    const exportStock = async (body: {
        exportType: string,
        description?: string,
        reference?: string,
        photoUrl?: string,
        details: any[]
    }) => {
        return await useAuthFetch('/api/stone/stock_export', {
            body,
            method: 'post'
        });
    }
    const upsertSizeChart = async (body: {
        typeId: number,
        shapeName: string,
        width: number,
        length: number,
        weightCt: number
    }) => {
        return await useAuthFetch<any[]>('/api/stone/size_chart',
            {
                key: 'size_chart',
                body,
                method: 'put'
            });
    }
    const map = async () => {
        const map = useState<any>('stoneMap', () => {
            return null
        });
        if (!map.value) {
            map.value = {};
            await list();
        }
        return map;
    }
    const transaction = async (id: number) => {
        return await useAuthFetch<any[]>('/api/stone/transaction', {
            params: {
                stone_id: id
            }
        })
    }
    const createStock = async (body: any) => {
        return await useAuthFetch<any[]>('/api/stone/create/stock', {
            key: 'stone_stock',
            body,
            method: 'post'
        })
    }
    const updateStockInfo = async (body: any) => {
        return await useAuthFetch<any[]>('/api/stone/stock_in_update', {
            key: 'stone_stock',
            body,
            method: 'put'
        })
    }

    const colors = async () => {
        return await useAuthFetch<any[]>('/api/stone/util/color')
    }
    const lengths = async () => {
        return await useAuthFetch<any[]>('/api/stone/util/length')
    }
    const createLength = async (body: any) => {
        return await useAuthFetch<any[]>('/api/stone/create/length', {
            key: 'stone_length',
            body,
            method: 'post'
        })
    };
    const createImport = async (body: any) => {
        return await useAuthFetch<any[]>('/api/stone/create/import', {
            key: 'import_stone',
            body,
            method: 'post'
        })
    };

    const listImport = async (filter: any): Promise<PaginatedData<any>> => {
        return await useAuthFetch<any[]>('/api/stone/import/list', {
            key: 'import_stone',
            params: filter
        })
    }
    const cancelImport = async (body: any) => {
        return await useAuthFetch<any[]>('/api/stone/delete/import', {
            key: 'import_stone',
            body,
            method: 'patch'
        })
    }
    return ({
        list,
        listShape,
        listSizeChart,
        map,
        upsertSizeChart,
        listStock,
        exportStock,
        transaction,
        colors,
        lengths,
        createStock,
        updateStockInfo,
        createLength,

        createImport,
        listImport,
        cancelImport,
    });
}