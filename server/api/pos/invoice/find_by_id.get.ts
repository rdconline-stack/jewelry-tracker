import type {Invoice} from "~/types/pos";

const invoice: Invoice = {
    createdAt: new Date('2024-07-08').toString(),
    createdBy: 1,
    createdByProfile: null,
    customerId: 43,
    description: '',
    details: [],
    discount: 0,
    index: 0,
    number: 'POS234345',
    prePaid: 0,
    status: 'pending',
    total: 4567,
    updatedAt: null,
    updatedBy: null,
    updatedByProfile: null
};
export default defineEventHandler(async (event) => {
    return {
        "errorCode": "200",
        "message": "successful_completion",
        "data": invoice
    }

})