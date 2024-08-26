import type {TimelineInvoice} from '~/types/pos';

const records: TimelineInvoice[] = [
    {
        status: 'submit',
        detail: null,
        createdAt: new Date('2024-08-04').toString(),
        createdBy: 1,
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/564x/3f/4d/ef/3f4def60ca7b7f8f72d9bf3a50a7b253.jpg'
        }
    },
    {
        status: 'send',
        detail: {
            schedulePay: new Date('2024-08-25').toString(),
            description: 'note add payment day!'
        },
        createdAt: new Date('2024-08-05').toString(),
        createdBy: 1,
        createdByProfile: {
            firstname: 'ឈន',
            lastname: 'សារុន',
            coverbackground: 'https://i.pinimg.com/564x/3f/4d/ef/3f4def60ca7b7f8f72d9bf3a50a7b253.jpg'
        }
    },
    {
        status: 'paid',
        detail: null,
        createdAt: new Date('2024-08-06').toString(),
        createdBy: 2,
        createdByProfile: {
            firstname: 'លឹម',
            lastname: 'ឈុនលី',
            coverbackground: 'https://i.pinimg.com/564x/2a/72/0e/2a720ef4c9a2329f60f7a01d646eea6c.jpg'
        }
    },
    {
        status: 'rejected',
        detail: null,
        createdAt: new Date('2024-08-011').toString(),
        createdBy: 2,
        createdByProfile: {
            firstname: 'លឹម',
            lastname: 'ឈុនលី',
            coverbackground: 'https://i.pinimg.com/564x/2a/72/0e/2a720ef4c9a2329f60f7a01d646eea6c.jpg'
        }
    }
];

export default defineEventHandler((event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": records
    }

})