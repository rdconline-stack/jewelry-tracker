import requestAPI, {getUserActions} from "~/server/utils/api.request";

export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'inventory/holder/all', 'inventory', 'read');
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
                ...map[dt.userId]
            }
        })
    }
    return data;
});
