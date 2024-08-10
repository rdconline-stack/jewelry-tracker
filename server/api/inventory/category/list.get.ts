import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'inventory/category/list',
        'inventory',
        'read'
    );
})
