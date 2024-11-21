import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
	return await requestAPI(event, 'inventory/jewelry_movement/upsert', 'jewelry', 'update');
})
/**
 * body format
 * jewelryId: number required;
 * labels = {};
 * note: string;
 * photo_urls: string;
 * action: 'insert' | 'delete' | 'accept';
 * metadata: object;
 */