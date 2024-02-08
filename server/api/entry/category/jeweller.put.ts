import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry_category/upsert_jeweller', 'service_entry_category', 'write');
})