import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/Jewelry/create', 'service_jewelry', 'create');
});
