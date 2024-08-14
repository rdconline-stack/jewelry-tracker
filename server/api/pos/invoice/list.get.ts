import {Invoice} from "~/types/pos";
const invoices: Invoice[] = [
    {
        id: 1,
        index: 1,
        details: [],
        customerId: 51,
        description: null,
        status: 'submit',
        number: 'POS247621',
        createdAt: new Date('2024-08-04').toString(),
        createdBy: 1,
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/736x/4e/eb/5c/4eeb5c1415d4da0a62fc30d3bc3b74c1.jpg'
        },
        prePaid: 0,
        discount: 0,
        total: 1503,
    },
    {
        id: 2,
        index: 2,
        details: [],
        customerId: 50,
        description: null,
        status: 'submit',
        number: 'POS247622',
        createdAt: new Date('2024-08-03').toString(),
        createdBy: 1,
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/736x/4e/eb/5c/4eeb5c1415d4da0a62fc30d3bc3b74c1.jpg'
        },
        prePaid: 5,
        discount: 15,
        total: 1503,
    },
    {
        id: 3,
        index: 3,
        details: [],
        customerId: 12,
        description: null,
        status: 'overdue',
        number: 'POS247625',
        createdAt: new Date('2024-08-03').toString(),
        createdBy: 1,
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/736x/4e/eb/5c/4eeb5c1415d4da0a62fc30d3bc3b74c1.jpg'
        },
        prePaid: 5,
        discount: 15,
        total: 1503,
    },
    {
        id: 4,
        index: 4,
        details: [],
        customerId: 11,
        description: null,
        status: 'paid',
        number: 'POS247625',
        createdAt: new Date('2024-08-03').toString(),
        createdBy: 1,
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/736x/4e/eb/5c/4eeb5c1415d4da0a62fc30d3bc3b74c1.jpg'
        },
        prePaid: 0,
        discount: 0,
        total: 897,
    }
]

export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": invoices
    }

})