import {GemItem} from "~/types/gem";

const details: GemItem[] = [

    {
        length: 1,
        width: 1,
        weightCT: 0.52,
        weightL: 2.5,
        quantity: 254,
        shape: 'round'
    },
    {
        length: 1.1,
        width: 1.1,
        weightCT: 0.5,
        weightL: 5.2,
        quantity: 178,
        shape: 'round'
    },
    {
        width: 2,
        length: 2,
        weightCT: 2.5,
        weightL: 10.24,
        quantity: 10,
        shape: 'heart'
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
