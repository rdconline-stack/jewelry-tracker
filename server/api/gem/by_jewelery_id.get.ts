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
]
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'x-app-version', useRuntimeConfig().public.appVersion);
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": details
    }
})
