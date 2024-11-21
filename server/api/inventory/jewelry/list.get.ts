import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
	return await requestAPI(event, 'inventory/jewelry/list', 'jewelry', 'read');
})
/**
 * filter params
 * holderId: number
 * search: string
 */