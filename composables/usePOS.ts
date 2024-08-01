import type {ObtainableItem} from "~/types/pos";

export const usePOS = () => {
    const list = async (filter: any) => {
        return await useAuthFetch<ObtainableItem[]>(
            '/api/pos/obtainable',
            {key: 'pos', params: filter}
        );
    }
    return {
        list
    }
}