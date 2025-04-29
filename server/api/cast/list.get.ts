import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/cast/list', 'cast', 'read', {onlyMeProp: 'handle_by'});

})