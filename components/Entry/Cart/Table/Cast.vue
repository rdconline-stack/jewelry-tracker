<script
	setup
	lang="ts"
>

import {useDateFormat} from "@vueuse/core";

const filter = ref({
	status: 'cut',
	isClosed: false,
	search: null
})
const itemsPerPage = ref(15);
const currentPage = ref(1);
const items = ref<any[]>([]);
const pagination = ref<any>();

const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	try {
		const {records, pagination: paginationResponse} = await useCast().listCast({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value,
		})
		if (records) items.value = records;
		if (paginationResponse) pagination.value = paginationResponse;
	} catch (e) {
		console.log(e)
	} finally {
		loading.value = false;
	}
}
const onFilter = () => {
	currentPage.value = 1;
	if (!loading.value) fetchData()
}
onMounted(() => {
	fetchData()
})
</script>

<template>
	<div class="d-flex flex-row align-center pa-2">
		<div>
			<v-text-field
				:label="$t('search')"
				min-width="180"
				append-inner-icon="$search"
				hide-details
				autofocus
				v-model="filter.search"
				@keydown.enter="onFilter"
			></v-text-field>
		</div>
	</div>
	<v-sheet
		v-if="loading"
		:height="$vuetify.display.height -220"
		border
		rounded
	>
		<UtilLoading
			icon="mdi-fire"
			color="warning"
		/>
	</v-sheet>
	<v-sheet
		v-else
		:height="$vuetify.display.height -220"
		border
		rounded
		class="d-flex flex-row flex-wrap align-content-start ga-1 pa-1 overflow-y-auto"
	>
		<template v-for="(c, i) in items">
			<v-hover #="{props, isHovering}">
				<v-card
					v-bind="props"
					width="233"
					min-height="300"
					:border="!isHovering"
					:elevation="isHovering ?  5 :  0"
					class="pa-2 cursor-pointer"
				>
					<div class="d-flex flex-row justify-space-between">
						<div class="d-flex flex-column">
							<div class="text-caption text-primary font-weight-bold">{{
									useDateFormat(c?.castDate, 'DD/MM/YYYY') }}
							</div>
							<pre>{{ c?.entryNumber }}</pre>
						</div>
						<v-avatar
							variant="elevated"
							color="primary"
						>{{ c?.remark }}
						</v-avatar>
					</div>
					<div class="text-body-2 d-flex flex-row align-center">
						<pre>ទឹក៖ </pre>
						<UtilMaterialView
							size="small"
							:code="c.materialCode"
							:level="c.netLevel"
							:actual-level="c.actualNetLevel"
						/>
					</div>
					<div>
						<pre></pre>
					</div>
					<div>
						<HelpJsonObj :obj="c"/>
					</div>
				</v-card>
			</v-hover>
		</template>
	</v-sheet>
	<UtilTablePagination
		deep
		:pagination
		v-model:items-per-page="itemsPerPage"
		v-model:current-page="currentPage"
		@updated="fetchData"
	/>
</template>

<style scoped>

</style>