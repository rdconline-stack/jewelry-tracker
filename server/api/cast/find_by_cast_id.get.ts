import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
    event,
    'service/cast/find_by_id',
    'cast',
    'read',
))