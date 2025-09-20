import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'customer/update_payment_status',
        'customer',
        'read');
})
