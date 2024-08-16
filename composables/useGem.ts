import type {PaginatedData} from "~/types/pagination";
import type {GemItem, GemTableData} from "~/types/gem";

export const useGem = () => {
    const list = async (filter: any): Promise<PaginatedData<GemTableData>> => {
        return await useAuthFetch<PaginatedData<GemTableData>>(
            '/api/gem/jewelry',
            {
                params: filter
            }
        )
    }
    const detailByJewelryId = async (jewelryId: number) => {
        return await useAuthFetch<GemItem[]>(
            '/api/gem/by_jewelery_id', {
                id: jewelryId
            }
        )
    }
    return {
        list,
        detailByJewelryId
    }
}