import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
    event,
    'service/cast_detail_track/by_cast_id',
    'cast',
    'read',
))