import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    // return await requestAPI(event, 'activity/staff/list', 'activity_staff', 'read');
    return await requestAPI(event, 'staff/list_by_position', 'staff', 'read');
});
