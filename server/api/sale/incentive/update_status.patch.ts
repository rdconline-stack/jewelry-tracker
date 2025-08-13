import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'sale/customer_group_incentive/update_status', 'incentive', 'write');
})
