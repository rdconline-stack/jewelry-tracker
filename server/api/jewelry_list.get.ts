import requestAPI, {setUpUserAction} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'service/jewelry/list', 'service_entry', 'read');
    if(data.data?.records) {
        data.data.records = await setUpUserAction(data.data.records, event);
    }
    return data;
})
