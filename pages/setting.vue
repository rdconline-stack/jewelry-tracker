<template>
    <div class="d-flex ga-5 pa-5">
        <v-sheet class="d-flex flex-column" width="200">
            <v-btn
                    v-for="m in routes"
                    variant="text"
                    class="justify-start"
                    :prepend-icon="m.icon"
                    :text="m.title"
                    :to="m.link"
            ></v-btn>&nbsp;
        </v-sheet>
        <v-sheet >
            <NuxtPage keepalive/>
        </v-sheet>
    </div>
</template>

<script setup>
const routes = ref([
    {
        title: $t('entry'),
        icon: 'mdi-note-text-outline',
        link: '/setting/entry-category'
    },
    {
        title: $t('entryDetail'),
        icon: 'mdi-tray-full',
        link: '/setting/material-category'
    },
]);
</script>

<style scoped>

</style>