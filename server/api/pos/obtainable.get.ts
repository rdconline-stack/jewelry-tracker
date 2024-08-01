import {ObtainableItem} from "~/types/pos";

const items: ObtainableItem[] = [
    {
        index: 1,
        id: 1,
        createdAt: new Date('2024-07-24').toString(),
        createdBy: 1,
        materialCode: 'K',
        netLevel: 70,
        parentCode: null,
        avatarUrl: 'https://i.pinimg.com/564x/21/73/13/217313bc7d5e2d612972d208ea7dd73c.jpg',
        jewelryCode: 'RDN4777-A-002',
        size: 'A2',
        grade: '0',
        designCode: '',
        laborCost: 0,
        orderNumber: '',
        resource: 'Inventory',
        customerId: 1,
        designAvatarUrl: ''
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