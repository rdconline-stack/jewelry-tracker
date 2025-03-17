import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry_detail/list_complement', 'service_entry_category', 'read');
})