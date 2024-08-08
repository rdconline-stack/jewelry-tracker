import type {Product} from "~/types/inventory";

export const usePOS = () => {
    const list = async (filter: any) => {
        return await useAuthFetch<Product[]>(
            '/api/inventory/item/list',
            {key: 'pos', params: filter}
        );
    }
    const materialColor = (code: string) => {
        if (code === 'k' || code === 'K') {
            return 'orange-darken-3'
        } else if (code === 's' || code === 'S') {
            return 'grey'
        } else {
            return ''
        }
    }
    return {
        list,
        materialColor

    }
}