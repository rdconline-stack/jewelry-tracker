import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'inventory/jewelry/list', 'jewelry', 'read', {onlyMeProp: 'holder_id'});
})
/**
 * filter params
 * holderId: number
 * search: string
 */