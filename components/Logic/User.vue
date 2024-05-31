<script setup lang="ts">
const users = await useUser().list()

</script>

<template>
    <slot :users="users"></slot>
</template>

<style scoped>

</style>