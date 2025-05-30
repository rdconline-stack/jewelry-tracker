// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-05-29',
    devtools: {
        enabled: false,
        timeline: {
            enabled: false
        }
    },
    modules: ['@vueuse/nuxt'],
    typescript: {
        strict: true
    },
    //@ts-ignore
    crossOriginPrefetch: true,
    ssr: false,
    css: [
        'vuetify/lib/styles/main.sass',
        '@mdi/font/css/materialdesignicons.min.css',
        '~/assets/css/setting.scss'
    ],
    build: {
        transpile: ['vuetify']
    },
    runtimeConfig: {
        merchantKey: process.env.MERCHANT,
        gatewayApi: process.env.GATEWAY_API,
        gatewayAuth: process.env.GATEWAY_AUTH,
        gatewayToken: process.env.TOKEN,
        gatewayEncKey: process.env.ENC_KEY,
        public: {
            appVersion: process.env.npm_package_version,
            authAPI: process.env.AUTH_API,
            mediaApi: process.env.MEDIA_API_URL,
            mediaBucket: process.env.MEDIA_BUCKET,
            mediaFolder: process.env.MEDIA_FOLDER,
            mediaAuth: process.env.MEDIA_AUTH,
            mediaToken: process.env.MEDIA_TOKEN,
            imageViewUrl: process.env.IMAGE_VIEW_URL,
            mainAppLink: process.env.MAIN_APP_LINK,
            ENV: process.env.ENV
        }
    }
})
