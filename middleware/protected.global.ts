export default defineNuxtRouteMiddleware(async (to, from) => {
    //@ts-ignore
    const token = useCookie('token').value;
    //@ts-ignore
    const user_id = useCookie('user_id').value;
    const isValidCookie =
        token
    ;
    switch (to.name) {
        case 'login-options': {
            if (isValidCookie) {
                return navigateTo('/');
            }
            break;
        }
        case 'login': {
            if (isValidCookie) {
                return navigateTo('/');
            }
            return;
        }
        case 'login-qr': {
            //@ts-ignore
            useCookie('token').value = to.query.token;
            //@ts-ignore
            useCookie('user_id').value = to.query.user_id;
            return navigateTo('/');
        }
        // case 'material-holder-holder': {
        //     const newRoute = `/material/holder-${to.params.holder}`;
        //     useRouter().addRoute(newRoute);
        // }
        default: {
        }
    }
    if (!isValidCookie) {
        return navigateTo(useRuntimeConfig().public.authAPI, {external: true});
    }
});