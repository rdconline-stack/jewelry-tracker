import '@/assets/css/main.scss';
import type {ThemeDefinition} from "vuetify";
import {createVuetify} from "vuetify";
import * as components from  'vuetify/components';
import * as directives from  'vuetify/directives';
import {md2} from "vuetify/blueprints";

const defaultTheme: ThemeDefinition = {
    dark: false,
    colors: {
        primary: '#B99095',
        secondary: '#FCB5AC',
        info: '#B5E5CF',
        success: '#3A9D2D',
        warning: '#FF9100'
    }
}


export default defineNuxtPlugin((nuxtApp) => {
    const vuetify = createVuetify({
        ssr:true,
        components,
        directives,
        theme: {
            defaultTheme: 'defaultTheme',
            themes: {
                defaultTheme
            }
        },
        icons: {
            defaultSet: 'mdi'
        },
        blueprint: md2,
    })
    nuxtApp.vueApp.use(vuetify);
})
