<script setup>
const props = defineProps(['gender']);
const color = computed(() => {
    switch (props.gender) {
        case 'F':
        case 'Female': return 'red';
        case 'M':
        case 'Male': return 'blue';
        default: return 'purple';
    }
});
const icon = computed(() => {
    switch (color.value) {
        case 'red': return 'mdi-face-woman-outline';
        case 'blue': return 'mdi-face-man-outline';
    }
    return 'mdi-help';
})
</script>

<template>
    <slot :color="color" :icon="icon"/>
</template>
<style scoped>

</style>