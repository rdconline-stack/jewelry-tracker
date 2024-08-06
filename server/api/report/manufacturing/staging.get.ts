import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'report/manufacturing/staging', 'manufacturing_report', 'read');
});
