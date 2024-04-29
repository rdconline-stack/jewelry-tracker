import {ProfileHandler} from "~/utils/auth/ProfileHandler";
import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";

export default defineNuxtRouteMiddleware(async (to, from) => {
    //@ts-ignore
    const token = useCookie('token').value;
    //@ts-ignore
    const user_id = useCookie('user_id').value;
    //@ts-ignore
    const expired = (useCookie('expired').value || '').split(' ')[0];
    const isValidCookie =
        token &&
        user_id &&
        expired &&
        new Date(expired).getTime() > new Date().getTime()
    ;
    if (!isValidCookie) {
        return navigateTo('/login/options');
    }
    const profileHandler = new ProfileHandler();
    const authenticationValidator: Ref<AuthenticationValidator> = ref({
        routeQuery: to.query,
        statusCode: "200",
        cookies: {
            token, user_id, expired
        },
        routeName: (to.name?.toString() || null),
        userProfile: undefined,
        routeNavigate: null,
        isAbortNavigation: false
    });
    authenticationValidator.value = await profileHandler.handle(authenticationValidator.value);
    if(!authenticationValidator.value.userProfile) {
        return navigateTo('/login/options');
    }
    useState('authProfile', () => authenticationValidator.value.userProfile);
});