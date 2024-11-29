import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'pos_v2/invoice/payment_create', 'invoice_payment', 'write');
})
