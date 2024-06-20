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
        <v-sheet min-width="300" class="flex-grow-1 flex-shrink-0">
            <NuxtPage keepalive/>
        </v-sheet>
    </div>
</template>

<script setup>
const routes = ref([
    {
        title: $t('entryCategory'),
        icon: 'mdi-note-text-outline',
        link: '/setting/entry-category'
    },
    {
        title: $t('materialCategory'),
        icon: 'mdi-shape',
        link: '/setting/material-category'
    },
    {
        title: $t('stoneSizeChart'),
        icon: 'mdi-diamond',
        link: '/setting/stone-size-chart'
    },
]);
</script>

<style scoped>

</style>