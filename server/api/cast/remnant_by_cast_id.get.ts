import requestAPI from "~/server/utils/api.request";


export default defineEventHandler(async (event) => await requestAPI(
    event,
    'service/cast_remnant/by_cast_id',
    'cast',
    'read',
))