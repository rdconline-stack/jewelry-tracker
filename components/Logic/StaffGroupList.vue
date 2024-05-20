<script setup lang="ts">
const list = await useStaff().groupList();
</script>
<template>
    <slot :groupList="list"/>
</template>

<style scoped>

</style>