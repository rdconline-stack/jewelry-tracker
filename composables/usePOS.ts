import type {ObtainableItem} from "~/types/pos";

export const usePOS = () => {
    const list = async (filter: any) => {
        return await useAuthFetch<ObtainableItem[]>(
            '/api/inventory/item/list',
            {key: 'pos', params: filter}
        );
    }
    return {
        list
    }
}