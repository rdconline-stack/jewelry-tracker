import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry/upsert_detail_weight_complement', 'service_entry', 'update');
})