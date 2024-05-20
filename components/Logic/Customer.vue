<script setup lang="ts">
const props = defineProps(['id']);
const customerMap = useState<any>('customerMap');
const name = computed(() => {
    return (customerMap?.value[props.id]?.name || '');
});
const group = computed(() => {
    return (customerMap?.value[props.id]?.group || '');
});
</script>
<template>
    <slot :customerName="name" :group="group"/>
</template>

<style scoped>

</style>