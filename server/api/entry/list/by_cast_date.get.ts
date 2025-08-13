import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry/list/by_cast_date', 'service_entry', 'read');
})