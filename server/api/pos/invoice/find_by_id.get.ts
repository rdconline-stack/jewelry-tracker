import type {Invoice} from "~/types/pos";

const invoice: Invoice = {
    createdAt: new Date('2024-07-08').toString(),
    createdBy: 1,
    createdByProfile: {
        coverbackground: '',
        firstname: 'Chhorn',
        lastname: 'Sarun'
    },
    customerId: 43,
    description: '',
    details: [
        {
            itemId: 8,
            quantity: 26,
            laborCost: 0,
            weight: 3015,
            materialRate: 2936,
            title: 'ខ្សែកបន្តោង',
            netLevel: 70,
            avatarUrl: '2024/test/jewelry1722650566113.png',
            color: null,
            categoryId: 3,
            typeId: 2,
            materialCode: 'K'
        },
        {
            itemId: 2,
            quantity: 10,
            laborCost: 100,
            weight: 2567,
            materialRate: 2936,
            title: 'អុីតាលី',
            netLevel: 70,
            avatarUrl: '2024/test/jw1720578186909.jpg',
            color: null,
            categoryId: 3,
            typeId: 2,
            materialCode: 'K'
        },
        {
            itemId: 4,
            quantity: 2,
            laborCost: 4,
            weight: 2000,
            materialRate: 2936,
            title: 'Italy',
            netLevel: 80,
            avatarUrl: '2024/test/jewelry1722587859975.png',
            color: null,
            categoryId: 3,
            typeId: 2,
            materialCode: 'K'
        }
    ],
    discount: 0,
    index: 0,
    number: 'POS234345',
    prePaid: 0,
    status: 'pending',
    total: 4567,
    updatedAt: null,
    updatedBy: null,
    updatedByProfile: {
        coverbackground: '',
        firstname: 'Chhorn',
        lastname: 'Sarun'
    }
};
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": invoice
    }

})