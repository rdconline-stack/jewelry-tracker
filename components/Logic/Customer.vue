<script setup lang="ts">
const props = defineProps(['id']);
const customerMap = useState('customerMap');
const groupMap = useState('customerGroupMap');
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