<script setup lang="ts">
const prop = defineProps<{id: number}>();
const staffMap = useState<any>('staffMap');
const name = computed(() => {
	if(staffMap && staffMap.value) {
        return (staffMap?.value[prop?.id]?.name || '');
	}
	return '';
});
const avatarUrl = computed(() => {
	if(staffMap && staffMap.value) {
		return (staffMap?.value[prop?.id]?.avatarUrl || '');
	}
	return null;
});
</script>
<template>
    <slot
	    :fullName="name"
	    :avatarUrl="avatarUrl"
    />
</template>

<style scoped>

</style>