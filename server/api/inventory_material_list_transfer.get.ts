import requestAPI, {setUpUserAction} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'inventory/material/list_transfer', 'inventory_material', 'read');
    if (data.data?.records) {
        data.data.records = await setUpUserAction(data.data.records, event);
        const users = await getUserActions(event, data.data.records.map((d:any) => d.toUserId));
        const map: any = {};
        if(users.data && users.data.length) {
            users.data.forEach((u: any) => {
                map[u.id] = u.profile
            });
        }
        data.data.records = data.data.records.map((dt: any) => {
            return {
                ...dt,
                toUserProfile: map[dt.toUserId]
            }
        })
    }
    return data;
});
