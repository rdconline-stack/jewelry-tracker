import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
        event, 'material/list',
        'material',
        'read'
    )
)
