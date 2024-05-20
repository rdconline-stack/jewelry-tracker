<script setup lang="ts">
const props = defineProps(['id']);
const groupMap = useState('customerGroupMap');
const customerMap = useState<any>('customerMap');
const name = computed(() => {
    return (customerMap?.value[props.id]?.name || '');
});
const group = computed(() => {
    return (customerMap?.value[props.id]?.group || '');
});
const groupColor = computed(() => {
    return (groupMap?.value[group]?.color || '');
})
</script>
<template>
    <slot :customerName="name" :group="group" :color="groupColor"/>
</template>

<style scoped>

</style>