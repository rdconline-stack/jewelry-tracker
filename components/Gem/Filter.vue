<script
	setup
	lang="ts"
>

const emit = defineEmits<{
	(e: 'filter', filter: any): void
}>()
const filter = ref<any>()
const loading = defineModel<boolean>();
const onFilter = () => {
	emit('filter', filter);
}
</script>

<template>
	<div class="d-flex flex-row align-center">
		<v-responsive
			max-width="220"
			class="pa-3"
		>
			<v-select
				variant="outlined"
				density="comfortable"
				hide-details
				:label="$t('status')"
			></v-select>
		</v-responsive>
		<v-responsive
			max-width="220"
			class="py-3 pe-3"
		>
			<v-text-field
				variant="outlined"
				density="comfortable"
				hide-details
				:label="$t('search')"
				placeholder="កូដគ្រឿង......"
			></v-text-field>
		</v-responsive>
		<v-btn
			@click="onFilter"
			:loading
			icon="$search"
			:disabled="loading"
		/>
		<v-spacer/>
		<slot></slot>
	</div>
	<v-divider/>
</template>

<style scoped>

</style>