import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry_category/all', 'service_entry_category', 'read');
});
