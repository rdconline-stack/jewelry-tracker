import {ObtainableItem} from "~/types/pos";

const items: ObtainableItem[] = [
    {
        quantity: null,
        weight: 2775,
        title: 'អុីតាលី',
        categoryId: 1,
        index: 1,
        jewelryId: 1,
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
        designAvatarUrl: '',
        customer: {
            fullName: 'លឹម ឈុនលី',
            group: 'Developer',
            parentCustomer: null,
            phone: '096 885 699',
        }
    },
    {
        quantity: 45,
        weight: 2775,
        title: 'អុីតាលី',
        categoryId: 1,
        index: 2,
        jewelryId: 2,
        createdAt: new Date('2024-07-24').toString(),
        createdBy: 1,
        materialCode: 'K',
        netLevel: 70,
        parentCode: null,
        avatarUrl: 'https://i.pinimg.com/564x/af/23/f5/af23f5a55efcd49808bbef0543701c89.jpg',
        jewelryCode: 'RDN4777-A-002',
        size: 'A2',
        grade: '0',
        designCode: '',
        laborCost: 0,
        orderNumber: '',
        resource: 'Inventory',
        customerId: null,
        designAvatarUrl: '',
        customer: {
            fullName: 'លឹម ឈុនលី',
            group: 'Developer',
            parentCustomer: null,
            phone: '096 885 699',
        }
    },
    {
        quantity: 1,
        weight: 2366,
        title: 'អុីតាលី',
        categoryId: 1,
        index: 3,
        jewelryId: 3,
        createdAt: new Date('2024-07-24').toString(),
        createdBy: 1,
        materialCode: 'K',
        netLevel: 70,
        parentCode: null,
        avatarUrl: 'https://i.pinimg.com/564x/47/99/0e/47990e29b594921cf2740f16f71918f4.jpg',
        jewelryCode: 'RDN4777-A-002',
        size: 'A2',
        grade: '0',
        designCode: '',
        laborCost: 0,
        orderNumber: '',
        resource: 'Inventory',
        customerId: 1,
        designAvatarUrl: '',
        customer: {
            fullName: 'លឹម ឈុនលី',
            group: 'Developer',
            parentCustomer: {
                fullName: 'Chhorn Sarun',
                group: 'Developer'
            },
            phone: '096 885 699',
        }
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