<script setup>
const props = defineProps(['percent']);
const progressColor = computed(() => {
    if (props.percent < 40) {
        return 'error';
    }
    if (props.percent < 55) {
        return 'warning'
    }
    if (props.percent < 90) {
        return 'orange-lighten-2';
    }
    return 'green';
});
</script>

<template>
    <slot :color="progressColor"/>
</template>
<style scoped>

</style>