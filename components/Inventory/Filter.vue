<script setup lang="ts">
const emit =  defineEmits<{
	(e: 'filter', filter: any): void;
}>();
const filter = ref<any>({
	search: null,
	branchId: 'H18'
})
</script>

<template>
	<div class="d-flex flex-row align-center">
		<v-responsive
			max-width="250"
			class="pa-3 pr-0"
		>
			<v-select
				density="comfortable"
				:label="$t('category')"
				variant="outlined"
				hide-details
			></v-select>
		</v-responsive>
			<v-responsive
			max-width="250"
			class="pa-3"
		>
			<v-text-field
				density="comfortable"
				:label="$t('search')"
				hide-details
				variant="outlined"
				append-inner-icon="mdi-magnify"
				v-model="filter.search"
			/>
		</v-responsive>
		<v-btn @click="emit('filter', filter)" icon="mdi-magnify"/>
		<v-spacer></v-spacer>
		<slot></slot>
	</div>
</template>

<style scoped>

</style>