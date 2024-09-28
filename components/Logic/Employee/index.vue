<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'updateJWIds', jewellerIds: any): void
}>()

const employees = useState<any[]>('staffs');
const positions = useState<any[]>('staffPositions');
const map = useState<any>('staffPositionMap');


const filter = ref<any>({
	groupId: null,
	search: null
})

const jewellerIds = ref<number[]>()

const onFilter = (event: any) => {
	filter.value = event;
}

const filterEmployees = computed(() => {
	let filtered: any[] = employees.value;
	if (filter.value.groupId) {
		filtered = filtered.filter((fi: any) => fi.positionId === filter.value.groupId);
		jewellerIds.value = filtered.map(jw => jw.id);
		emit('updateJWIds', jewellerIds.value)
	}
	if (filter.value.search) {
		filtered = filtered
			.filter((fi: any) => {
				return (fi.fullName + (fi.nickname || ''))
					.toLowerCase()
					.includes(filter.value.search.toLowerCase().toLocaleString().trim())
			});
	}
	
	return filtered;
})
</script>

<template>
	<slot
		:positions="positions"
		:staffs="filterEmployees"
		:onFilter="onFilter"
		:positionMap="map"
	/>
</template>

<style scoped>

</style>