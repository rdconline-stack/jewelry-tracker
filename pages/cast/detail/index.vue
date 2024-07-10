<script setup lang="ts">
import type {CastDetail} from "~/types/cast";
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import {statuesWax} from "~/types/utilities-filter";
import {useDebounceFn} from "@vueuse/core";

const router = useRouter();

const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
});
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('status'),
		key: 'status',
		width: 120,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('castDetail'),
		key: 'castDetail',
		sortable: false,
		width: 300
	},
	{
		title: $t('jewelryInfo'),
		key: 'info',
		sortable: false,
		width: 400
	},
	// {
	// 	title: $t('createdBy'),
	// 	key: 'createdBy',
	// 	sortable: false,
	// 	width: 170
	// },
	// {
	// 	title: $t('createdAt'),
	// 	key: 'createdAt',
	// 	sortable: false,
	// 	width: 170
	// },
	{
		title: $t('updatedBy'),
		key: 'updatedByProfile',
		sortable: false,
		width: 170
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		width: 185,
		align: 'end'
	},
	{
		title: $t('weight'),
		key: 'weightResult',
		sortable: false,
		align: 'center'
	},
	// {
	// 	title: $t('cutAction'),
	// 	key: 'cutAction',
	// 	sortable: false,
	// 	align: 'end'
	// },
	// {
	// 	title: $t('action'),
	// 	key: 'action',
	// 	align: 'end',
	// 	sortable: false,
	// 	width: 80
	// }
])
const loading = ref(false);
const filter = ref<any>({
	status: null,
	search: null
})
const status = statuesWax;
const serverItems = ref<CastDetail[]>();
const paginationData = ref<Pagination>();
const limitData = ref<number>(20);
const getItem = async () => {
	loading.value = true;
	filter.value = {...filter.value, limit: limitData.value};
	const {records, pagination, summary} = await useCast().listDetail(filter.value);
	if (records) {
		serverItems.value = records
	}
	if (pagination) {
		paginationData.value = pagination
	}
	if (summary) {
		console.log(summary)
	}
	loading.value = false;
}
const paginationHandler = (event: any) => {
	const pageFilter = useUtil().handlePageChange(event, filter.value);
	filter.value = {...filter.value, ...pageFilter}
	getItem();
}
const colorStatus = (status: string) => {
	switch (status) {
		case 'deleted':
			return 'error'
		case 'wax':
			return 'warning'
		default:
			return 'indigo'
	}
}
const updateFilter = () => {
	filter.value = {...filter.value, page: 1}
	getItem()
}
const throttleSearch = useDebounceFn(updateFilter, 800);
onMounted(async () => {
	await getItem();
})
</script>

<template>
	<v-data-table-server
		v-model:items-per-page="limitData"
		:items="serverItems"
		:height="$vuetify.display.height - 176"
		:headers="headers"
		:loading="loading"
		:items-length="paginationData?.totalRecord || 0"
		fixed-header
		hover
		class="text-body-2"
		:items-per-page-text="$t('itemsPerPageText')"
		@update:page="paginationHandler({page: $event})"
	>
		<template #top>
			<div class="px-3 d-flex flex-row justify-space-between align-center">
				<v-btn
					variant="tonal"
					rounded
					prepend-icon="mdi-arrow-left-circle"
					:text="$t('back')"
					@click="router.back()"
				/>
				<div class="d-flex flex-row ga-2">
					<v-responsive min-width="250" max-width="250" class="py-2">
						<v-text-field
							:label="$t('search')"
							v-model="filter.search"
							variant="outlined"
							density="comfortable"
							append-inner-icon="mdi-magnify"
							hide-details
							@update:model-value="throttleSearch"
						></v-text-field>
					</v-responsive>
					<v-responsive min-width="200" max-width="200" class="py-2">
						<v-select
							variant="outlined"
							:label="$t('status')"
							:items="status"
							v-model="filter.status"
							hide-details
							density="comfortable"
							persistent-clear
							clearable
							@update:model-value="updateFilter"
						>
							<template #selection="{item}">
								<v-chip variant="text" :color="item.raw.color">
									<template #prepend>
										<v-icon
											class="px-2"
											:icon="item.raw.icon"
										/>
									</template>
									<template #append>
										{{ item.raw.title }}
									</template>
								</v-chip>
							</template>
							<template #item="{item, props}">
								<v-list-item v-bind="props" variant="text" :class="`text-${item.raw.color}`">
									<template #prepend>
										<v-icon
											:icon="item.raw.icon"
										/>
									</template>
								</v-list-item>
							</template>
						</v-select>
					</v-responsive>
				</div>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				:opacity="50"
				image="/empty.png"
				:text="$t('noData')"
			/>
		</template>
		<template #loading>
			<v-skeleton-loader
				type="list-item-three-line"
			/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.status="{value}">
			<CastUtilStatus
				:value
			/>
		</template>
		<template #item.castDetail="{item}">
			<v-chip
				class="font-weight-bold"
				:color="colorStatus(item.status)"
			>
				{{ item.remark }}
			</v-chip>
			<div>{{ item.entryNumber }}</div>
		</template>
		<template #item.info="{item}">
			<UtilJewelryInformation
				:hide-weight="true"
				:dialog-image="true"
				:show-material="true"
				:item
				:width="300"
			/>
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				v-if="value"
				:date="value"
				format="DD/MM/YY hh:mm A"
				:show-day="true"
			/>
		</template>
		<template #item.updatedByProfile="{value}">
			<UtilUserCreatedByProfile
				:item="value"
			/>
		</template>
		<template #item.updatedAt="{value}">
			<div class="d-flex justify-end">
				<UtilDateView
					v-if="value"
					:date="value"
					:show-day="true"
					format="DD/MM/YY hh:mm A"
				/>
			</div>
		</template>
		<template #item.weightResult="{value}">
			<strong>{{ value }}</strong>
		</template>
		<template #item.cutAction="{item}">
			<CastUtilCutProgress
				:item
			/>
		</template>
		<template #item.action="{item}">
			<UtilGroupAction
				:item
			/>
		</template>
	</v-data-table-server>
</template>

<style scoped>

</style>