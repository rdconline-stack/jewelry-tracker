import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
	return await requestAPI(event, 'report/cast/list_track', 'service_report', 'read');
});
