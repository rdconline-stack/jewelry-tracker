import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'manufacturing/notify', 'manufacturing_notify', 'read');
});
