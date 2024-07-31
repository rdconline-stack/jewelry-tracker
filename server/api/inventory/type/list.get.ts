import type {InventoryType} from "~/types/inventory";

const items: InventoryType[] = [
    {
        id: 1,
        title: 'គ្រឿង',
        color: 'success',
        description: '',
    },
]
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": items
    }
})