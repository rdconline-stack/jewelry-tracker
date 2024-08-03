
import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
        event, 'inventory/item/find_by_id',
        'inventory',
        'read'
    )
)
