export default defineNuxtRouteMiddleware(async (to, from) => {
    const clientVersion = localStorage.getItem('appVersion');
    const serverVersion = useRuntimeConfig().public.appVersion;

    if (clientVersion !== serverVersion) {
        const shouldRefresh = confirm('A new version is available. Refresh now?');
        if (shouldRefresh) {
            localStorage.setItem('appVersion', serverVersion);
            window.location.reload();
        }
    }
});