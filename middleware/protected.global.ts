export default defineNuxtRouteMiddleware(async (to, from) => {
    //@ts-ignore
    const token = useCookie('token').value;
    //@ts-ignore
    const user_id = useCookie('user_id').value;
    const isValidCookie =
        token &&
        user_id
    ;
    switch (to.name) {
        case 'login-options':{
            if(isValidCookie) {
                return navigateTo('/');
            }
            break;
        }
        case 'login': {
            if(isValidCookie) {
                return navigateTo('/');
            }
            return;
        }
        case 'login-qr': {
            useCookie('token').value = to.query.token;
            useCookie('user_id').value = to.query.token;
            return navigateTo('/');
        }
        // case 'material-holder-holder': {
        //     const newRoute = `/material/holder-${to.params.holder}`;
        //     useRouter().addRoute(newRoute);
        // }
        default: {
        }
    }
    console.log('hello', to.name, to.path, to.params)
    if (!isValidCookie) {
        return navigateTo(useRuntimeConfig().public.authAPI, {external: true});
    }
});