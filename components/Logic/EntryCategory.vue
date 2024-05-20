<script setup lang="ts">
const entryCategories = useState('entryCategories');
</script>
<template>
    <slot :categories="entryCategories"/>
</template>

<style scoped>

</style>