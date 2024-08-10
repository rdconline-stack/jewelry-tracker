import {MaterialRate} from "~/types/pos";

const items: MaterialRate[] = [
    {
        title: 'មាស',
        materialCode: 'K',
        bid: 2335,
        bidPercent: 0.1,
        ask: 2936,
        askPercent: 0.2,
        updatedAt: new Date('2024-08-07').toString()
    },
    {
        title: 'មាសស',
        materialCode: 'KW',
        bid: 2335,
        bidPercent: 0.1,
        ask: 2936,
        askPercent: 0.2,
        updatedAt: new Date('2024-08-07').toString()
    },
    {
        title: 'ប្រាក់',
        materialCode: 'S',
        bid: 25,
        bidPercent: -0.2,
        ask: 45,
        askPercent: 0.5,
        updatedAt: new Date('2024-08-05').toString()
    }
]
export default defineEventHandler(async (event) => {
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": items
    }

})