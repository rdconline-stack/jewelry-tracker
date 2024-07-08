<script setup lang="ts">
const prop = defineProps<{id?: number}>();
const stoneTypeMap = useState<any>('stoneMap');
const stoneTypeObject = computed(() => {
    const id = prop?.id || -1;
    if(stoneTypeMap && stoneTypeMap.value) {
        return (stoneTypeMap?.value[id] || {});
    }
    return {};
});
const typeName = computed(() => {
	return stoneTypeObject.value.name || '';
});
</script>
<template>
    <slot
	    :typeName="typeName"
    />
</template>

<style scoped>

</style>