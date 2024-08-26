import {GemTableData} from "~/types/gem";

const items: GemTableData[] = [
    {
        index: 1,
        id: 1,
        remark: 'GEM20312',
        avatarUrl: 'https://image.ttlonline.net/c1/img/?path=2024/test/jw1722392276588.PNG&width=&height=&quot;',
        grade: '2A',
        size: '23',
        createdAt: new Date('2024-08-12').toString(),
        jewelryCode: 'RDGEA3942',
        createdBy: 23,
        jewelryId: 232,
        parentCode: null,
        customerId: 25,
        quantity: 103,
        weight: 12,
        designAvatarUrl: 'https://image.ttlonline.net/c1/img/?path=2024/test/jw1722392276588.PNG&width=&height=&quot;',
        designCode: 'RGADS2139',
        orderNumber: '213213',
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/564x/e4/d4/f8/e4d4f840c98ecc82807b905ff2b1f297.jpg'
        },
        description: '',
        details: [],
        isCounted: true
    },
    {
        index: 2,
        id: 2,
        remark: 'GEM20313',
        avatarUrl: 'https://image.ttlonline.net/c1/img/?path=2024/test/jw1722392276588.PNG&width=&height=&quot;',
        grade: '2A',
        size: '23',
        createdAt: new Date('2024-08-12').toString(),
        jewelryCode: 'RMA-1239',
        createdBy: 23,
        jewelryId: 232,
        parentCode: null,
        customerId: 25,
        quantity: 103,
        weight: 12,
        designAvatarUrl: 'https://image.ttlonline.net/c1/img/?path=2024/test/jw1722392276588.PNG&width=&height=&quot;',
        designCode: 'RGADS2139',
        orderNumber: '213213',
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/564x/e4/d4/f8/e4d4f840c98ecc82807b905ff2b1f297.jpg'
        },
        description: '',
        details: [],
        isCounted: false
    },
    {
        index: 3,
        id: 3,
        remark: 'GEM20313',
        avatarUrl: 'https://image.ttlonline.net/c1/img/?path=2024/test/jw1722392276588.PNG&width=&height=&quot;',
        grade: '2A',
        size: '23',
        createdAt: new Date('2024-08-12').toString(),
        jewelryCode: 'RMA-1239',
        createdBy: 23,
        jewelryId: 232,
        parentCode: null,
        customerId: 25,
        quantity: 103,
        weight: 12,
        designAvatarUrl: 'https://image.ttlonline.net/c1/img/?path=2024/test/jw1722392276588.PNG&width=&height=&quot;',
        designCode: 'RGADS2139',
        orderNumber: '213213',
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/564x/e4/d4/f8/e4d4f840c98ecc82807b905ff2b1f297.jpg'
        },
        description: '',
        details: [],
        isCounted: true
    }
]
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": {
            pagination: {},
            records: items
        }
    }
})