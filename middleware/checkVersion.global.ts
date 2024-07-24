export default defineNuxtRouteMiddleware(async (to, from) => {
    const clientVersion = localStorage.getItem('appVersion');
    const serverVersion = useRuntimeConfig().public.appVersion;

    if(!clientVersion || clientVersion !== serverVersion) {
        localStorage.setItem('appVersion', serverVersion);
    }
});