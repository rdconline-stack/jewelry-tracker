import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'manufacturing/tracking_daily_count', 'manufacturing', 'read');
});
