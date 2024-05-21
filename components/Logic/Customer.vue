<script setup lang="ts">
const props = defineProps(['id']);
const groupMap = useState('customerGroupMap');
const customerMap = useState<any>('customerMap');
const name = computed(() => {
    if(customerMap && customerMap.value) {
        return (customerMap.value[props.id]?.name || '');
    }
    return '';
});
const group = computed(() => {
    if(customerMap && customerMap.value) {
        return (customerMap.value[props.id]?.group || '');
    }
    return '';
});
const groupColor = computed(() => {
    if(groupMap && groupMap.value) {
        return (groupMap.value[group]?.color || '');
    }
    return '';
})
</script>
<template>
    <slot :customerName="name" :group="group" :color="groupColor"/>
</template>

<style scoped>

</style>