import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'sale/set_jewelry_seller',
        'seller',
        'write');
})
