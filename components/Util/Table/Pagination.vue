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
	<div class="d-flex text-body-2 align-center justify-end pa-0 pt-1 ga-1">
		<v-sheet
			width="110"
		>{{ $t('itemsPerPageText') }}:
		</v-sheet>
		<div>
			<v-select
				width="95"
				v-model="itemsPerPage"
				density="compact"
				class="font-weight-bold"
				hide-details
				:items="[15,25,50,100]"
				@update:model-value="emit('updated')"
			/>
		</div>
		<v-btn
			:disabled="currentPage ===  1"
			density="comfortable"
			icon="mdi-arrow-left"
			variant="tonal"
			rounded
			@click="movePage(-1)"
		></v-btn>
		
		<v-sheet
			min-width="117"
			class="text-center"
		>
			{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
			<b>{{ pagination?.totalRecord }}</b>
		</v-sheet>
		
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