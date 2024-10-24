import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'report/entry_detail/in_progress', 'service_report', 'read');
});
