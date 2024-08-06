import {useAuthCheck} from "~/composables/useAuthCheck";

export default defineNuxtRouteMiddleware(async (to, from) => {
    // useAuthCheck
    return navigateTo(to);
});