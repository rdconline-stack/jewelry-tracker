import type {EstimateItem} from "~/types/cast";

const items: EstimateItem[] = [
    {
        materialCode: 'K',
        netLevel: 80,
        factor: 15.5
    },
    {
        materialCode: 'K',
        netLevel: 75,
        factor: 15
    },
    {
        materialCode: 'K',
        netLevel: 70,
        factor: 14
    },
    {
        materialCode: 'K',
        netLevel: 65,
        factor: 14
    },
    {
        materialCode: 'K',
        netLevel: 60,
        factor: 13
    },
    {
        materialCode: 'K',
        netLevel: 55,
        factor: 13
    },
    {
        materialCode: 'K',
        netLevel: 50,
        factor: 12
    },
    {
        materialCode: 'K',
        netLevel: 45,
        factor: 12
    },
    {
        materialCode: 'K',
        netLevel: 40,
        factor: 12
    },
    {
        materialCode: 'K',
        netLevel: 35,
        factor: 12
    },
    {
        materialCode: 'K',
        netLevel: 30,
        factor: 12
    },

    {
        materialCode: 'KW',
        netLevel: 80,
        factor: 15.5
    },
    {
        materialCode: 'KW',
        netLevel: 75,
        factor: 15
    },
    {
        materialCode: 'KW',
        netLevel: 70,
        factor: 14
    },
    {
        materialCode: 'KW',
        netLevel: 65,
        factor: 14
    },
    {
        materialCode: 'KW',
        netLevel: 60,
        factor: 13
    },
    {
        materialCode: 'KW',
        netLevel: 55,
        factor: 13
    },
    {
        materialCode: 'KW',
        netLevel: 50,
        factor: 12
    },
    {
        materialCode: 'KW',
        netLevel: 45,
        factor: 12
    },
    {
        materialCode: 'KW',
        netLevel: 40,
        factor: 12
    },
    {
        materialCode: 'KW',
        netLevel: 35,
        factor: 12
    },
    {
        materialCode: 'KW',
        netLevel: 30,
        factor: 12
    },

    {
        materialCode: 'S',
        netLevel: 100,
        factor: 10
    },
    {
        materialCode: 'K',
        netLevel: 100,
        factor: 18
    },
    {
        materialCode: 'KW',
        netLevel: 100,
        factor: 18
    },
    {
        materialCode: 'K',
        netLevel: 96,
        factor: 20
    },
    {
        materialCode: 'KW',
        netLevel: 96,
        factor: 20
    },
    {
        materialCode: 'K',
        netLevel: 97,
        factor: 20
    },
    {
        materialCode: 'KW',
        netLevel: 97,
        factor: 20
    },
]
export default defineEventHandler(async (event) => {
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": items
    }

})