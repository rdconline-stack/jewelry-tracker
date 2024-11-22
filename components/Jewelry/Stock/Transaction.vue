<script
	setup
	lang="ts"
>
const prop = defineProps<{
	jewelry: any,
}>();
const jewelryId = computed(() => {
	if (prop.jewelry) {
		return prop.jewelry.jewelryId
	}
	return null
})

const {data, status} = await useLazyAsyncData('transaction-stock', () => useInventory().movementStock({
	jewelryId: jewelryId.value
}), {
	watch: [jewelryId]
});
</script>

<template>
	
	<div
		v-if="status == 'pending'"
		class="text-center pt-5"
	>
		Loading data!
	</div>
	<div
		
		class="text-center pt-5 text-body-2"
		v-if="status== 'success' && data.records.length == 0"
	>
		<div>{{ $t('noTransaction') }}!</div>
		<v-icon icon="mdi-timeline-remove-outline"></v-icon>
	</div>
	<v-timeline
		v-if="status == 'success' && data"
		density="comfortable"
		class="bg-indigo-lighten-5 pl-4"
		align="center"
		side="end"
	>
		<v-timeline-item
			dot-color="white"
			v-for="item in data.records"
			icon="mdi-printer"
			icon-color="pink"
		>
			<template #opposite>
				<v-sheet
					class="bg-transparent"
					width="70"
				>
					<v-chip
						size="small"
						class="text-uppercase"
						:text="$t(item.status)"
					/>
				</v-sheet>
			</template>
			<div class="d-flex">
				<strong class="me-4">
					<UtilDateView
						:date="item.createdAt"
						format="DD/MM/YYYY hh:mm A"
					/>
				</strong>
				<div>
					<UtilUserCreatedByProfile :item="item.createdByProfile"/>
				</div>
			</div>
		</v-timeline-item>
	
	</v-timeline>
</template>

<style scoped>

</style>