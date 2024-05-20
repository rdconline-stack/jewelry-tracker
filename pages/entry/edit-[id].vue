<template>
    <suspense>
        <EntryFormUpsertJewelry
            :entry-id="useRoute().params.id"
        />
        <template #fallback>
            Loading...
        </template>
    </suspense>
</template>

<script setup>
definePageMeta({
    layout: false,
    validate: async (route) => {
        return typeof route.params.id === 'string' && /^\d+$/.test(route.params.id)
    }
});
</script>

<style scoped>

</style>