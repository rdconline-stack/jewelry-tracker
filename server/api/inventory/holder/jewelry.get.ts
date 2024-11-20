import requestAPI, {setUpUserAction} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'inventory/jewelry_holder/list', 'inventory', 'read');

    if(data.data && data.data.length) {
        const users = await getUserActions(event, data.data.map((d:any) => d.holderId));
        const map: any = {};
        if(users.data && users.data.length) {
            users.data.forEach((u: any) => {
                map[u.id] = u.profile
            });
        }
        data.data = data.data.map((dt: any) => {
            return {
                ...dt,
                ...map[dt.holderId]
            }
        })
    }
    return data;
});
