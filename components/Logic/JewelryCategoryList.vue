<script setup lang="ts">
const categories = useState('jewelryCategories');
</script>
<template>
    <slot :categories="categories"/>
</template>

<style scoped>

</style>