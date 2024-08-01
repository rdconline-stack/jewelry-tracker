import {InventoryMovement} from "~/types/inventory";

const details: InventoryMovement[] = [
    {
        index: 1,
        status: 'Imported',
        id: 23,
        invoiceNumber: '',
        photoUrls: '',
        quantity: 11,
        weight: 2568,
        description: '',
        createdBy: 1,
        createdAt: new Date('2024-07-18 03:24:00').toString(),
        createdByProfile: {
            coverbackground: 'https://i.pinimg.com/736x/75/c6/4e/75c64e6dcab1b65bceedb5fddec3f028.jpg',
            firstname: 'A',
            lastname: 'Rosie'
        }
    },
    {
        index: 2,
        id: 250,
        status: 'POS',
        invoiceNumber: 'RAGA9217',
        photoUrls: 'https://i.pinimg.com/564x/83/3b/08/833b080d984b80f51bcc926d65122668.jpg; https://i.pinimg.com/736x/04/33/a7/0433a7bd89bff8caa100c61a464db5c5.jpg',
        quantity: 50,
        weight: 6172,
        description: 'ទិញពីណា😂',
        createdBy: 2,
        createdAt: new Date('2024-07-08 03:24:00').toString(),
        createdByProfile: {
            coverbackground: 'https://i.pinimg.com/564x/79/85/6f/79856f847d55891d2eaeda82bcd06902.jpg',
            firstname: 'Chhorn',
            lastname: 'Sarun'
        }
    },
    {
        index: 3,
        id: 4058,
        status: 'Exported',
        invoiceNumber: 'RAGA9217',
        photoUrls: 'https://i.pinimg.com/564x/83/3b/08/833b080d984b80f51bcc926d65122668.jpg; https://i.pinimg.com/736x/04/33/a7/0433a7bd89bff8caa100c61a464db5c5.jpg',
        quantity: 10,
        weight: 587,
        description: 'ទិញពីណា😂',
        createdBy: 2,
        createdAt: new Date('2024-07-08 03:24:00').toString(),
        createdByProfile: {
            coverbackground: 'https://i.pinimg.com/564x/79/85/6f/79856f847d55891d2eaeda82bcd06902.jpg',
            firstname: 'Lim',
            lastname: 'Chhunly'
        }
    },
]
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": details
    }
})