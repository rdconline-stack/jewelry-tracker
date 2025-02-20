import requestAPI, {getUserActions} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'inventory/jewelry_holder/list', 'inventory', 'read');

    if (data.data && data.data.length) {
        const users = await getUserActions(event);
        const map: any = {};
        if (users.data && users.data.length) {
            users.data.forEach((u: any) => {
                map[u.id] = u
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
