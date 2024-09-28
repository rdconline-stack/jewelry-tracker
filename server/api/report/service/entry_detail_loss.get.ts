import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'report/service/entry_detail_loss', 'service_report', 'read');
});
