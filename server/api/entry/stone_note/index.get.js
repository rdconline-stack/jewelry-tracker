import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry_stone_note/by_entry_id', 'service_entry', 'read');
});
