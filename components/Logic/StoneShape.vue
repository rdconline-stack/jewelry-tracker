<script setup lang="ts">
const prop = defineProps<{id?: number}>();
const map = useState<any>('shapeMap');
const obj = computed(() => {
    const id = prop?.id || -1;
    if(map && map.value) {
        return (map?.value[id] || {});
    }
    return {};
});
const shapeName = computed(() => {
	return obj.value.name || '';
});
</script>
<template>
    <slot
	    :shapeName="shapeName"
    />
</template>

<style scoped>

</style>