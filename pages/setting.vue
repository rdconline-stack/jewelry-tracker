<template>
    <div>
        <h1>I am the parent view</h1>
        <div>
            <template v-for="m in routes">
                <v-btn
                        variant="text"
                        :prepend-icon="m.icon"
                        :text="m.title"
                        :to="m.link"
                ></v-btn>&nbsp;
            </template>
        </div>
        <NuxtPage />
    </div>
</template>

<script setup>
definePageMeta({
    middleware: "protected"
});
const routes = ref([
    {
        title: $t('entry'),
        icon: 'mdi-note-text-outline',
        link: '/setting/entry'
    },
    {
        title: $t('entryDetail'),
        icon: 'mdi-tray-full',
        link: '/setting/accessory'
    },
]);
</script>

<style scoped>

</style>