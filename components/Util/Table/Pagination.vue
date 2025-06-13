<script
	setup
	lang="ts"
>
const props = withDefaults(defineProps<{
	deep?: boolean;
	pagination?: any
}>(), {
	deep: false,
})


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

const loading = defineModel<boolean>('loading', {
	default: false,
});
const updateItemsPerPage = () => {
	currentPage.value = 1;
	emit('updated')
}
const movePage = (cursor: number) => {
	currentPage.value = currentPage.value + cursor;
	emit('updated')
}
const lastPage = () => {
	currentPage.value = props.pagination.totalPage;
	emit('updated')
}
const firstPage = () => {
	currentPage.value = 1;
	emit('updated')
}

</script>

<template>
	<div
		class="d-flex text-body-2 align-center justify-end pa-0 pt-1 ga-1"
	
	>
		<v-sheet
			width="110"
		>{{ $t('itemsPerPageText') }}:
		</v-sheet>
		<div>
			<v-select
				:disabled="loading"
				width="95"
				v-model="itemsPerPage"
				density="compact"
				class="font-weight-bold"
				hide-details
				:items="[15,25,50,100]"
				@update:model-value="updateItemsPerPage"
			/>
		</div>
		<v-btn
			v-if="deep"
			:disabled="currentPage ===  1 || loading"
			density="comfortable"
			icon="mdi-page-first"
			variant="text"
			rounded
			@click="firstPage"
		></v-btn>
		<v-btn
			:disabled="currentPage ===  1 || loading"
			density="comfortable"
			icon="mdi-arrow-left"
			variant="tonal"
			rounded
			@click="movePage(-1)"
		></v-btn>
		
		<v-sheet
			min-width="150"
			class="text-center"
		>
			{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
			<b>{{ pagination?.totalRecord }}</b>
		</v-sheet>
		
		<v-btn
			:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage == 0 || loading"
			density="comfortable"
			icon="mdi-arrow-right"
			variant="tonal"
			rounded
			@click="movePage(+1)"
		></v-btn>
		<v-btn
			v-if="deep"
			:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage == 0 || loading"
			density="comfortable"
			icon="mdi-page-last"
			variant="text"
			rounded
			@click="lastPage"
		></v-btn>
	</div>
</template>

<style scoped>

</style>