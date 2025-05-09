import requestAPI from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'sale/invoice_json/create', 'invoice_sample', 'write');
})
