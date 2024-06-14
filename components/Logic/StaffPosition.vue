<script setup lang="ts">
const prop = defineProps<{id?: number}>();
const positionMap = useState<any>('positionMap');
const positionObj = computed(() => {
    const id = prop?.id || -1;
    if(positionMap && positionMap.value && prop.id) {
        return (positionMap?.value[id] || {});
    }
    return {};
});
const title = computed(() => {
	return positionObj.value.title || '';
});
</script>
<template>
    <slot
	    :title="title"
    />
</template>

<style scoped>

</style>