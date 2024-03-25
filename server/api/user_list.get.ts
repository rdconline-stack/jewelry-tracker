import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'mg/list/user_action', 'mg_user', 'read');
});
