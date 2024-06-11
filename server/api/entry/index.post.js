import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry/create', 'service_entry', 'write');
});
