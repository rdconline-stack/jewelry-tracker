import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry/toggle_close_entry_progress', 'service_entry', 'update');
});
