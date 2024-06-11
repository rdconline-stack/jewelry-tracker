import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/entry/modify_detail_weight_spare', 'service_entry', 'update');
});
