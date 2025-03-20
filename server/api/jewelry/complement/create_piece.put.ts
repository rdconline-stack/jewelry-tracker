import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'jewelry/create-complement', 'jewelry_of_action', 'update');
})
