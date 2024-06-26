<script setup lang="ts">
const props = defineProps(['positionId', 'search', 'ids']);
const list = useState<any>('staffs')
const filteredStaffs = computed(() => {
    let filtered: any[] = list.value || [];
    if (props.positionId) {
        filtered = filtered.filter((fi: any) => fi.positionId === props.positionId);
    }
    if (props.search) {
        filtered = filtered
            .filter((fi: any) => {
                return (fi.fullName + (fi.nickname || ''))
                    .toLowerCase()
                    .includes(props.search.toLowerCase().toLocaleString().trim())
            });
    }
    if(props.ids && Array.isArray(props.ids)) {
        filtered = props.ids.length ? filtered.filter((fi: any) => props.ids.includes(fi.id)) : [];
    }
    return filtered;
});
</script>
<template>
    <slot :staffList="filteredStaffs"/>
</template>

<style scoped>

</style>