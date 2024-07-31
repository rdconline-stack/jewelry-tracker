<script setup lang="ts">
const id = computed(()=>useRoute().params.id);
</script>

<template>
<div>{{id}}</div>
</template>

<style scoped>

</style>