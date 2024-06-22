<script setup lang="ts">
const props = defineProps<{
    status: string
}>();
const icon = computed(() => {
    switch (props.status) {
        case 'in_progress':
        case 'IN_PROGRESS': return '$loading';
        case 'COMPLETED':
        case 'completed': return '$complete';
        case 'FREEZE':
        case 'freeze': return '$warning';
    }
    return '$minus';
});
const color = computed(() => {
    switch (props.status) {
        case 'in_progress':
        case 'IN_PROGRESS': return 'info';
        case 'COMPLETED':
        case 'completed': return 'success';
        case 'FREEZE':
        case 'freeze': return 'blue';
    }
    return 'warning';
});
</script>

<template>
    <slot :icon="icon" :color="color"/>
</template>
<style scoped>

</style>