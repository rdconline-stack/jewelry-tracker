import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'sale/get_all_seller',
        'seller',
        'read');
})
