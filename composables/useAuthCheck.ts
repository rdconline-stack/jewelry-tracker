export const useAuthCheck = (view: string) => {
    const authProfile: Ref<any> = useState('authProfile');
    let isAuth = !!authProfile.value?.openAuth;
    const views = authProfile.value?.views || [];
    return (isAuth || views.includes(view));
}