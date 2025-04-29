import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/cast/list', 'cast', 'read', {only_me_prop: 'handle_by'});

})