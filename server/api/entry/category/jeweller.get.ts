import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry_category/jeweller', 'service_entry_category', 'read');
})