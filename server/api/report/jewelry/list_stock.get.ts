import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'report/jewelry/list_stock', 'service_report', 'read');
});
