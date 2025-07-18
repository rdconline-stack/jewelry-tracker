<script
	setup
	lang="ts"
>
defineProps<{
	filter: any
}>();
const loading = ref(false);
const onSearch = () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
	}, 1220)
}
const paginationServer = ref();
const itemsPerPage = ref(15);
const currentPage = ref(1);
</script>

<template>
	<div class="d-flex flex-row ga-2">
		<v-sheet
			width="350"
			class="fill-height  h-100 pa-2"
		>
			<div>
				<v-select :label="$t('stage')"/>
			</div>
			<div>
				<v-select :label="$t('category')"/>
			</div>
			<div>
			
			</div>
			<v-row dense>
				<v-col>
					<v-select :label="$t('group')"/>
				</v-col>
				<v-col>
					<v-select :label="$t('customer')"></v-select>
				</v-col>
			</v-row>
			<div>
				<v-text-field
					autofocus
					label="Search"
					append-inner-icon="$search"
					@keydown.enter="onSearch"
				/>
			</div>
			<v-btn
				:disabled="loading"
				:loading
				height="50"
				block
				placeholder="លេខកូដគ្រឿង,...."
				append-icon="$search"
				@click="onSearch"
			>Search
			</v-btn>
		</v-sheet>
		<div class="flex-fill bg-white">
			<v-sheet
				:height="$vuetify.display.height - 185"
			>
				{{ filter }}
			</v-sheet>
			<v-divider/>
			<div class="pa-1">
				<v-spacer/>
				<UtilTablePagination
					:pagination="paginationServer"
					:loading
					v-model:items-per-page="itemsPerPage"
					v-model:current-page="currentPage"
				/>
			</div>
		</div>
	</div>
</template>

<style scoped>

</style>