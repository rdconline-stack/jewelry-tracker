import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'jewelry/available_for_casting/list', 'jewelry_available', 'read');
})
