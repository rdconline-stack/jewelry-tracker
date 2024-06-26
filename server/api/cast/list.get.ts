import type {ListCast} from '~/types/cast'

const casts: ListCast[] = [
    {
        index: 1,
        number: 74,
        entryNumber: 'CST241419',
        status: 'setupWax',
        materialCode: 'S',
        netLevel: 100,
        createdAt: 'Wed Jun 26 2024 14:07:19 GMT+0700 (Indochina Time)',
        createdBy: 8,
        updatedAt: null,
        updatedBy: null,
        weightWax: 1267,
        weightEstimate: 12670,
        weightActual: 12750,
        weightResult: 12750,
        weightClean: 12734,
        weightShake: 12734,
        weightRoot: 6903,
        weightJewelry: 5829,
    },
    {
        index: 2,
        number: 75,
        entryNumber: 'CST241419',
        status: 'setupWax',
        materialCode: 'K',
        netLevel: 70,
        createdAt: 'Wed Jun 26 2024 14:07:19 GMT+0700 (Indochina Time)',
        createdBy: 31,
        updatedAt: null,
        updatedBy: null,
        weightWax: 572,
        weightEstimate: null,
        weightActual: null,
        weightResult: null,
        weightClean: null,
        weightShake: null,
        weightRoot: null,
        weightJewelry: null,
    },
]
export default defineEventHandler(async (event) => {
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": {
            casts
        }
    }

})