import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'jewelry/detail', 'jewelry_read', 'read');
})
