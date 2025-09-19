import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'stone/transaction/list', 'stone_type', 'read');
});
