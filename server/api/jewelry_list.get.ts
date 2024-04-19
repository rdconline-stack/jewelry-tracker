import requestAPI, {setUpUserAction} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    return await requestAPI(event, 'service/jewelry/list', 'service_entry', 'read');
})
