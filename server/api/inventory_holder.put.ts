import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'inventory/holder/upsert', 'inventory_holder', 'create');
});
