import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'customer/create',
        'customer',
        'write');
})
