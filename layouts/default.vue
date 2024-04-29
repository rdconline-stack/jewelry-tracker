<script lang="ts" setup>

const menu: Ref<any[]> = ref([
    {
        title: $t('entry'),
        icon: 'mdi-note-text-outline',
        link: '/entry'
    },
    {
        title: $t('entryDetail'),
        icon: 'mdi-tray-full',
        link: '/entry/detail'
    },
    {
        title: 'ស្តុកប្រើប្រាស់',
        icon: 'mdi-gold',
        link: '/material/me'
    },
    {
        title: $t('jewelry'),
        icon: 'mdi-string-lights',
        link: '/jewelry'
    },
    {
        title: $t('report'),
        icon: 'mdi-chart-bar-stacked',
        link: '/report'
    },
    {
        title: 'Test-Lab',
        icon: 'mdi-hand-coin',
        link: '/test'
    },
    {
        title: $t('setting'),
        icon: 'mdi-cogs',
        link: '/setting'
    }
])
const profile: Ref<any> = useState('authProfile');
const logout = () => {
    console.warn('log out!');
}
const snackbar: Ref<boolean> = ref(false);
const snackState = useDefaultSnackbar();
const timeout = ref(2000);
watch(snackState, () => {
    if (snackState.value.method && snackState.value.method !== 'GET') {
        snackbar.value = true;
        setTimeout(() => {
            snackbar.value = false;
        }, timeout.value);
    }
});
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
                    <UtilLanguage/>
                </div>
            </template>

        </v-app-bar>
        <v-main>
            <slot></slot>
            <v-snackbar
                    v-model="snackbar"
                    :timeout="timeout"
                    :color="snackState.color"
                    variant="elevated"
            >
                {{ snackState.message }}
            </v-snackbar>
        </v-main>

    </v-layout>
</template>

<style scoped></style>
