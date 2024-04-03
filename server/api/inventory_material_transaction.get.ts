import requestAPI, {setUpUserAction} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'inventory/material/list_transaction', 'inventory_material', 'read');
    if(data.data?.records) {
        data.data.records = await setUpUserAction(data.data.records, event);
    }
    return data;
});
