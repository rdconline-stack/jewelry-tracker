import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
	return await requestAPI(event, 'inventory/jewelry_movement/list', 'jewelry', 'read');
})
/**
 * filter params
 * jewelryId: number
 * search: string
 * createdBy: number
 * startDate: string
 * endDate: string
 * pagination: object
 * 
 * 
 */