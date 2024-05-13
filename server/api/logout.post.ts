import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event: any) => {
    deleteCookie(event, 'token');
    deleteCookie(event, 'user_id');
    deleteCookie(event, 'expired');
    return requestAPI(event, 'user/logout', 'user', 'read');
});
