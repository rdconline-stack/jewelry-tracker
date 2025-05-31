import '@/assets/css/main.scss';
import type {ThemeDefinition} from "vuetify";
import {createVuetify} from "vuetify";
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import {md2} from "vuetify/blueprints";
import {VCalendar} from "vuetify/labs/components";

const defaultTheme: ThemeDefinition = {
    dark: false,
    colors: {
        primary: '#074173',
        'primary-light': '#1679AB',
        secondary: '#5DEBD7',
        success: '#3A9D2D',
        warning: '#FF9100',
        accent: '#DC5F00'
    }
}


export default defineNuxtPlugin((nuxtApp) => {
    const vuetify = createVuetify({
        components: {
            VCalendar,
            ...components
        },
        directives,
        theme: {
            defaultTheme: 'defaultTheme',
            themes: {
                defaultTheme
            }
        },
        defaults: {
            VCard: {
                elevation: 0,
                border: false
            },
            VTextField: {
                density: 'comfortable',
                variant: 'outlined'
            },
            VTextarea: {
                rows: 2,
                density: 'comfortable',
                variant: 'outlined'
            },
            VSelect: {
                density: 'comfortable',
                variant: 'outlined'
            },
            VCheckbox: {
                color: 'indigo'
            },
            VDatePicker: {
                elevation: 0
            }
        },
        icons: {
            defaultSet: 'mdi',
            aliases: {
                search: 'mdi-magnify',
                back: 'mdi-arrow-left-circle',
                gem: 'mdi-diamond-stone',
                addStone: 'mdi-select-drag',
                requireProgress: 'mdi-progress-alert',
                successProgress: 'mdi-progress-check'
            }
        },
        blueprint: md2,
    })
    nuxtApp.vueApp.use(vuetify);
})
