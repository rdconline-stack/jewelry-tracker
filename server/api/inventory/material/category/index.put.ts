import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'inventory/material_category/upsert', 'inventory_material', 'write');
});
