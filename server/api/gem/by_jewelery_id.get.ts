import {GemItem} from "~/types/gem";

const details: GemItem[] = [

    {
        length: 1,
        width: 1,
        weightCT: 0.52,
        quantity: 254,
        currentQuantity: 0,
        shape: 'round'
    },
    {
        length: 1.1,
        width: 1.1,
        weightCT: 0.5,
        quantity: 178,
        currentQuantity: 0,
        shape: 'round'
    },
    {
        width: 2,
        length: 2,
        weightCT: 2.5,
        quantity: 10,
        currentQuantity: 0,
        shape: 'round'
    },
    {
        width: 1.5,
        length: 1.5,
        weightCT: 2.5,
        quantity: 50,
        currentQuantity: 0,
        shape: 'round'
    },
    {
        width: 1.3,
        length: 1.3,
        weightCT: 2.5,
        quantity: 10,
        currentQuantity: 0,
        shape: 'heart'
    },
    {
        width: 1.6,
        length: 1.6,
        weightCT: 2.5,
        quantity: 50,
        currentQuantity: 0,
        shape: 'round'
    }

]
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": details
    }
})
