import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
	return await requestAPI(event, 'jewelry/set_production_status', 'jewelry_of_action', 'update');
})
