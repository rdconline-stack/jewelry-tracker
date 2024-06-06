export const useNotify = () => {
    const list = async (forceFetch: boolean = false) => {
        const notify = useState<any[]>('notify');
        if(!notify.value || forceFetch){
            const data= await useAuthFetch<any[]>('/api/notify', {key: 'notify'});
            // @ts-ignore
            notify.value = (data ?? {});
        }
        return notify;
    };
    return ({
        list
    });
}