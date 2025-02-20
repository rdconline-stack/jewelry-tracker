import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'user/list-profiles', 'mg_user', 'read');
});
