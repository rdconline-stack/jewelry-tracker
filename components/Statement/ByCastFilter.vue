<script
	setup
	lang="ts"
>
const filter = defineModel('filter', {
	default: {
		onlyMe: false,
		remark: null,
		search: null,
		isClosed: false,
	}
});
const loading = defineModel<boolean>('loading', {
	default: false,
});
const emit = defineEmits<{
	(e: 'search'): void
}>()
</script>

<template>
	<div class="d-flex flex-row ga-2 pa-2">
		<div>
			<v-checkbox
				hide-details
				density="comfortable"
				:label="$t('myEntry')"
				v-model="filter.onlyMe"
				@update:model-value="emit('search')"
			/>
		</div>
		<div>
			<v-checkbox
				hide-details
				density="comfortable"
				:label="$t('castClosed')"
				v-model="filter.isClosed"
				@update:model-value="emit('search')"
			/>
		</div>
		<div>
			<v-text-field
				width="150"
				hide-details
				append-inner-icon="mdi-counter"
				type="number"
				hide-spin-buttons
				:label="$t('castRemark')"
				v-model="filter.remark"
				@keydown.enter="emit('search')"
			/>
		</div>
		<div>
			<v-text-field
				width="220"
				hide-details
				append-inner-icon="$search"
				:label="$t('search')"
				v-model="filter.search"
				@keydown.enter="emit('search')"
			/>
		</div>
		<div>
			<v-btn
				icon="$search"
				:loading
				:disabled="loading"
				@click="emit('search')"
			/>
		</div>
	</div>
</template>

<style scoped>

</style>