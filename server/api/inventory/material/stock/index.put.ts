import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'inventory/material/modify_stock', 'inventory_material', 'update');
});
