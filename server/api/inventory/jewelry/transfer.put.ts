import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
	return await requestAPI(event, 'inventory/jewelry_transfer/upsert', 'jewelry', 'update');
})
