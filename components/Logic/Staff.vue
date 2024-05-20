<script setup lang="ts">
const props = defineProps(['id']);
const staffMap = useState<any>('staffMap');
const name = computed(() => {
    return (staffMap?.value[props.id]?.name || '');
});
</script>
<template>
    <slot :fullName="name" />
</template>

<style scoped>

</style>