import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event: any) => {
    return await requestAPI(event, 'user/profile-features', 'profile', 'read');
});
