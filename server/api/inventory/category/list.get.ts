import type {InventoryCategory} from "~/types/inventory";

const items: InventoryCategory[] = [
    {
        id: 1,
        title: 'ចិញ្ចៀន',
        color: 'indigo',
        description: '',
        typeId: 1
    },
    {
        id: 2,
        title: 'ក្រវិល',
        color: '',
        description: '',
        typeId: 1
    },
    {
        id: 3,
        title: 'ខ្សែក',
        color: '',
        description: 'គ្រឿងទិញសម្រាប់ដើរផ្សារ',
        typeId: 1
    }

]
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": items
    }
})