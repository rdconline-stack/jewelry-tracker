import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/jewelry/create', 'service_jewelry', 'create');
});
