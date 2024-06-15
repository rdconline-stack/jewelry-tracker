<script setup lang="ts">
const materials = useState('materials');
</script>
<template>
    <slot :materials="materials"/>
</template>

<style scoped>

</style>