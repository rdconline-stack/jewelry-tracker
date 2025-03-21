import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'design/category/upsert', 'jewelry_of_action', 'update');
})
