import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'sale/list_customer_remain_payment',
        'sale_invoice',
        'read');
})
