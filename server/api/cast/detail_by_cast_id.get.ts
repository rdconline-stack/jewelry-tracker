import requestAPI from "~/server/utils/api.request";


export default defineEventHandler(async (event) => {
    return await requestAPI(event,'service/cast_detail/by_cast_id', 'cast', 'read');

})