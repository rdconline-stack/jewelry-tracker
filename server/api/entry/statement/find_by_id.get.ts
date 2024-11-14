import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/statement/find_by_id', 'service_entry', 'read');
})
