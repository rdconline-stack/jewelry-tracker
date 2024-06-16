<script setup lang="ts">
const prop = defineProps<{id?: number}>();
const staffMap = useState<any>('staffMap');
const staffObject = computed(() => {
    const id = prop?.id || -1;
    if(staffMap && staffMap.value) {
        return (staffMap?.value[id] || {});
    }
    return {};
});
const fullName = computed(() => {
	return staffObject.value.fullName || '';
});
const latinName = computed(() => {
	return staffObject.value.latinName || '';
});
const nickname = computed(() => {
	return staffObject.value.nickname || '';
});
const avatarUrl = computed(() => {
	return staffObject.value.avatarUrl || null;
});
const gender = computed(() => {
	return staffObject.value.gender || null;
});
const positionId = computed(() => {
	return staffObject.value.positionId || null;
});
</script>
<template>
    <slot
	    :fullName="fullName"
	    :latinName="latinName"
	    :nickname="nickname"
	    :avatarUrl="avatarUrl"
	    :gender="gender"
	    :positionId="positionId"
    />
</template>

<style scoped>

</style>