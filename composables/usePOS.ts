import type {Product} from "~/types/inventory";
import type {Invoice, MaterialRate} from "~/types/pos";

export const usePOS = () => {
    const list = async (filter: any) => {
        return await useAuthFetch<Product[]>(
            '/api/inventory/item/list',
            {key: 'pos', params: filter}
        );
    }

    const listInvoice = async (filter: any) => {
        return await useAuthFetch<Invoice[]>(
            '/api/pos/invoice/list',
            {
                key: 'Invoice',
                params: filter
            }
        )
    }
    const submit = async (body: Invoice) => {
        return await useAuthFetch<Invoice>(
            '/api/inventory/',{
                method: 'post',
                body
            }
        )
    }
    const materialColor = (code: string) => {
        if (code === 'k' || code === 'K') {
            return 'orange-darken-3'
        } else if (code === 's' || code === 'S') {
            return 'grey'
        } else {
            return ''
        }
    };
    const colorUpDown = (value: number) => {
        if (value > 0) {
            return 'success'
        } else {
            return 'error'
        }
    }
    const materialRates = async () => {
        const materials = await useAuthFetch<MaterialRate[]>(
            '/api/pos/material/list',
            {key: 'pos'}
        );
        const materialState = useState<MaterialRate[]>('materialRateState', () => {
            return materials
        })
        return materialState.value;
    }
    const upsertMaterial = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/pos/material/upsert',
            {body, method: 'put'}
        );
    }
    return {

        submit,
        list,
        listInvoice,
        materialColor,
        colorUpDown,
        materialRates,
        upsertMaterial
    }
}