import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'sale/detail',
        'sale_invoice',
        'read');
})
