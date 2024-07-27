import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
    event,
    'service/cast/upsert_detail',
    'cast',
    'write',
))