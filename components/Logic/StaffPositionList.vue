<script setup lang="ts">
const list = await useStaff().positionList();
</script>
<template>
    <slot :positionList="list"/>
</template>

<style scoped>

</style>