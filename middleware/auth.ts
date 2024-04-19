import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";
import {LoginHandler} from "~/utils/auth/LoginHandler";
import {TokenHandler} from "~/utils/auth/TokenHandler";
import {ProfileHandler} from "~/utils/auth/ProfileHandler";
export default defineNuxtRouteMiddleware(async (to, from) => {

    const loginHandler = new LoginHandler();
    const tokenHandler = new TokenHandler();
    const profileHandler = new ProfileHandler();

    loginHandler
        .setNext(tokenHandler)
        .setNext(profileHandler);

    const authenticationValidator: Ref<AuthenticationValidator> = ref({
        routeQuery: to.query,
        statusCode: "401",
        cookies: {
            // @ts-ignore
            token: useCookie('token').value,
            // @ts-ignore
            user_id: useCookie('user_id').value,
            // @ts-ignore
            expired: useCookie('expired').value
        },
        routeName: (to.name?.toString() || null),
        userProfile: undefined,
        routeNavigate: null,
        isAbortNavigation: false
    });
    authenticationValidator.value = await loginHandler.handle(authenticationValidator.value);
    if(authenticationValidator.value.isAbortNavigation) {
        return abortNavigation('');
    }
    // console.log(authenticationValidator.value)
    switch (authenticationValidator.value.statusCode) {
        case '200': {
            useState('auth', () => authenticationValidator.value);
            // @ts-ignore
            useCookie('token').value = authenticationValidator.value.cookies.token;
            // @ts-ignore
            useCookie('user_id').value = authenticationValidator.value.cookies.user_id;
            // @ts-ignore
            useCookie('expired').value = authenticationValidator.value.cookies.expired;

            if(authenticationValidator.value.routeNavigate) {
                const r = useState('redirect');
                r.value = authenticationValidator.value.routeNavigate;
            }
            break;
        }
        case '401': {
            return navigateTo('/login/options');
            // return navigateTo(useRuntimeConfig().public.authAPI, {external: true});
        }
    }

})
