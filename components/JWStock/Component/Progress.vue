<script
	setup
	lang="ts"
>
import {undefined} from "zod";

defineProps<{
	filter: any
}>();
const loading = ref(false);

const onSearch = () => {
	currentPage.value = 1
	fetchData()
}

const items = ref<any[]>([])
const filter = ref<any>(
	{
		isFinished: false,
		isManufacturing: true,
		search: null
	}
)
const paginationServer = ref();
const summaryServer = ref();
const itemsPerPage = ref(15);
const currentPage = ref(1);
const fetchData = async () => {
	loading.value = true;
	const {records, summary, pagination} = await useJewelry().list({
		...filter.value,
		limit: itemsPerPage.value,
		page: currentPage.value,
	});
	if (records) {
		items.value = records;
	}
	if (pagination) {
		paginationServer.value = pagination;
	}
	if (summary) {
		summaryServer.value = summary;
	}
	loading.value = false;
}
</script>

<template>
	<div class="d-flex flex-row ga-2">
		<v-sheet
			min-width="350"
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
					v-model="filter.search"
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
				class="d-flex flex-row flex-wrap align-content-start pa-2 ga-1 overflow-y-auto"
			>
				<div
					class="flex-fill fill-height"
					v-if="loading"
				>
					<UtilLoading/>
				</div>
				<div
					class="flex-fill "
					v-else-if="items.length == 0"
				>
					<UtilEmpty :text="$t('notFound')"/>
				</div>
				<template v-else-if="items.length>0">
					<JWStockCartItem
						v-for="item in items"
						:jw="item"
					/>
				</template>
			</v-sheet>
			<v-divider/>
			<div class="pa-1 d-flex flex-row align-center">
				<div class="d-flex flex-row text-caption">
					<div
						v-if="summaryServer"
						v-for="[key, value] in Object.entries(summaryServer)"
					>
						<div>{{ key }}: <b> {{
								typeof value == 'number' ? formatNum(value, 'compact', 0) : undefined
							}}</b>
						</div>
					</div>
				</div>
				<v-spacer/>
				<UtilTablePagination
					deep
					:pagination="paginationServer"
					:loading
					v-model:items-per-page="itemsPerPage"
					v-model:current-page="currentPage"
					@updated="fetchData"
				/>
			</div>
		</div>
	</div>
</template>

<style scoped>

</style>