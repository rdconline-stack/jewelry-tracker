import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(
        event,
        'inventory/material/all',
        'inventory_material',
        'read',
        {
            onlyMeProp: 'user_id'
        }
    );
});
