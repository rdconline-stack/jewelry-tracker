import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'stone/size_chart/list', 'stone_size_chart', 'read');
})