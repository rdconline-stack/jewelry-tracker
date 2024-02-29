<script lang="ts" setup>

import type {Action} from "~/types/action";

const menu: Ref<any[]> = ref([
    {
        title: 'បញ្ជីជួសជុល',
        icon: 'mdi-note-text-outline',
        link: '/'
    },
    {
        title: 'គ្រឿងក្នុងកញ្ជប់',
        icon: 'mdi-tray-full',
        link: '/entry_detail'
    },
    {
        title: 'គ្រឿងសល់',
        icon: 'mdi-dots-hexagon',
    },
    {
        title: 'បញ្ជីគ្រឿង',
        icon: 'mdi-string-lights',
        link: '/jewelry'
    },
    {
        title: 'របាយ៍ការណ',
        icon: 'mdi-chart-bar-stacked'
    },
    {
        title: 'Test-Lab',
        icon: 'mdi-hand-coin',
        link: '/test'
    }
])
const profile: Ref<any> = useState('authProfile');
const logout = () => {
    console.warn('log out!');
}
</script>


<template>
    <v-layout>
        <v-app-bar
                color="primary"
                density="compact"
                elevation="0"
        >
            <template v-slot:prepend>
                <v-btn variant="tonal" icon="mdi-home" :href="useRuntimeConfig().public.mainAppLink"></v-btn>
            </template>
            <template v-slot:append>
                <template v-for="m in menu">
                    <v-btn
                            variant="text"
                            :prepend-icon="m.icon"
                            :text="m.title"
                            :to="m.link"
                    ></v-btn>&nbsp;
                </template>
                <v-divider vertical class="ma-3" thickness="5"></v-divider>
                <div class="py-2">
                    <v-menu location="bottom">
                        <template v-slot:activator="{props}">
                            <v-btn v-bind="props" :text="profile?.profile?.firstname + profile?.profile?.lastname"
                                   variant="tonal">
                                <template v-slot:append>
                                    <v-avatar size="30">
                                        <UtilImage :src="profile?.profile?.coverbackground"/>
                                    </v-avatar>
                                </template>
                            </v-btn>
                        </template>
                        <v-card>
                            <v-btn append-icon="mdi-export" block color="error" text="Logout"
                                   @click="logout"
                                   variant="tonal"></v-btn>
                        </v-card>
                    </v-menu>
                </div>
                <div>
                    <UtilLanguage />
                </div>
            </template>

        </v-app-bar>
        <v-main>
            <slot></slot>
        </v-main>

    </v-layout>
</template>

<style scoped></style>
