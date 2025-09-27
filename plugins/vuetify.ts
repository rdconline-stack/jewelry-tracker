import '@/assets/css/main.scss';
import type {ThemeDefinition} from "vuetify";
import {createVuetify} from "vuetify";
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import {md2} from "vuetify/blueprints";
import {VCalendar} from "vuetify/labs/components";

const light: ThemeDefinition = {
    dark: false,
    colors: {
        primary: '#074173',
        'primary-light': '#1679AB',
        secondary: '#5DEBD7',
        success: '#3A9D2D',
        'success-light': '#F1F8E9',
        warning: '#FF9100',
        accent: '#DC5F00',
        'accent-light': '#F0F4C3',
        error: '#F44336',
        'error-darken-1': '#E53935'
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
            defaultTheme: 'light',
            themes: {
                light,
            }
        },
        defaults: {
            VDialog: {
                persistent: false,
                width: 'auto'
            },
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
            },
            VToolbar: {
                density: 'compact'
            }
        },
        icons: {
            defaultSet: 'mdi',
            aliases: iconsAlias
        },
        blueprint: md2,
    })
    nuxtApp.vueApp.use(vuetify);
})
