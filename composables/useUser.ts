export const useUser = () => {
    const list = async (forceFetch = false) => {
        const users = useState<any[]>('users');
        if(!users.value || forceFetch){
            const data= await useAuthFetch<any[]>('/api/user_list', {key: 'users'});
            // @ts-ignore
            users.value = (data || []).map(m => {
                m.title = m.code + ' - ' + m.name;
                return m;
            });
        }
        const userMap = useState<any>('userMap', () => { return {}});
        users.value.forEach((l: any) => {
            userMap.value[l.id] = l;
        })
        return users;
    }
    const map = async () => {
        const userMap = useState<any>('userMap');
        if(!userMap.value) {
            userMap.value = {};
            await list();
        }
        return userMap;
    };
    return ({
        list,
        map
    });
}
