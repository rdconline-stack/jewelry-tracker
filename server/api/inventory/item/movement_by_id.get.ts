
import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
        event, 'inventory/item/list_stock_movement',
        'inventory',
        'read'
    )
)
