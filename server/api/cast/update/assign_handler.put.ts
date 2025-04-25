import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => await requestAPI(
    event,
    'service/cast/assign_handle_staff',
    'cast',
    'write',
))