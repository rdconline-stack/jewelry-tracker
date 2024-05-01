<template>
    <suspense>
        <EntryFormAdd :category-id="useRoute().query.categoryId"/>
        <template #fallback>
            Loading...
        </template>
    </suspense>
</template>

<script setup>
definePageMeta({
    middleware: "protected",
    layout: false,
    validate: async (route) => {
        return typeof route.query.categoryId === 'string' && /^\d+$/.test(route.query.categoryId)
    }
})
</script>

<style scoped>

</style>