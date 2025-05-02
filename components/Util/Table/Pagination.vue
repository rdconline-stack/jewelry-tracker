<script
	setup
	lang="ts"
>
const props = defineProps<{
	pagination?: any
}>()


const emit = defineEmits<{
	(e: 'updated'): void,
}>()

const itemsPerPage = defineModel('itemsPerPage', {
	default: 25,
	required: true
});
const currentPage = defineModel('currentPage', {
	default: 1,
	required: true,
})
const movePage = (cursor: number) => {
	currentPage.value = currentPage.value + cursor;
	emit('updated')
}
</script>

<template>
	<div class="d-flex text-body-2 align-center justify-end pa-0  pt-1 ga-2">
		<div>{{ $t('itemsPerPageText') }}:</div>
		<v-sheet width="95">
			<v-select
				v-model="itemsPerPage"
				density="compact"
				hide-details
				:items="[15,25,50,100]"
				@update:model-value="emit('updated')"
			/>
		</v-sheet>
		<v-btn
			:disabled="currentPage ===  1"
			density="comfortable"
			icon="mdi-arrow-left"
			variant="tonal"
			rounded
			@click="movePage(-1)"
		></v-btn>
		
		<div class="mx-2 text-caption">
			{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
			{{ pagination?.totalRecord }}
		</div>
		
		<v-btn
			:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage == 0"
			density="comfortable"
			icon="mdi-arrow-right"
			variant="tonal"
			rounded
			@click="movePage(+1)"
		></v-btn>
	</div>
</template>

<style scoped>

</style>