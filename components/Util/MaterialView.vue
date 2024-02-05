<script setup lang="ts">
const props = defineProps(['code', 'level'])
</script>

<template>
<v-chip
    variant="text"
    class="text-uppercase font-weight-bold"
    :text="`${code}-${level}%`"
    :color="code === 'k' ? 'warning' :
    code==='s' ? 'grey': ''
"
></v-chip>
</template>

<style scoped>

</style>