import requestAPI from "~/server/utils/api.request";
export default defineEventHandler(async (event) => {
    const data = await requestAPI(event, 'inventory/material/list_transfer', 'inventory_material', 'read');
    if (data.data?.records) {
        const users = await getUserActions(event, data.data.records.map((d) => d.toUserId));
        const map = {};
        if (users.data && users.data.length) {
            users.data.forEach((u) => {
                map[u.id] = u.profile;
            });
        }
        data.data.records = data.data.records.map((dt) => {
            return {
                ...dt,
                toUserProfile: map[dt.toUserId]
            };
        });
    }
    return data;
});
