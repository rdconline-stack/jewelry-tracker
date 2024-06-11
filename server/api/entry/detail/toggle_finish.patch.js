import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry/toggle_finish_entry_detail', 'service_entry', 'update');
});
