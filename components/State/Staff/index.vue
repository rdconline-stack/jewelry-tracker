<script
	setup
	lang="ts"
>
const prop = defineProps<{
	code: string
}>()


const staffs = useState<any[]>('staffV2', () => {
	return []
});
const staffByCode = computed(() => {
	if (staffs.value && staffs.value.length > 0) {
		return staffs.value.find((v) => v.code.toLowerCase() === prop.code.toLowerCase())
	}
	return {}
})
</script>

<template>
	
	<slot
		:staffs="staffs"
		:staff="staffByCode"
	/>
</template>

<style scoped>

</style>