<script
	setup
	lang="ts"
>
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
		title: $t('resource'),
		key: 'parentCode',
		width: 250,
		sortable: false,
		align: 'start'
	},
	{
		title: $t('status'),
		key: 'status',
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
		title: $t('note'),
		key: 'note',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelryInfo'),
		key: 'info',
		sortable: false,
		width: 400,
		align: 'center'
	},
	{
		title: $t('updatedBy'),
		key: 'updatedByProfile',
		sortable: false,
		align: 'center',
		width: 220
	},
	{
		title: $t('weight'),
		key: 'weightResult',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('statusEntry'),
		key: 'statusEntry',
		sortable: false,
		align: 'end'
	},
])
const loading = ref(false);
const filter = ref<any>({
	categoryId: null,
	status: null,
	search: null,
	hasEntry: false,
	orderBy: 'updated_at',
	orderDir: 'desc',
})
const status = statuesWax;
const serverItems = ref<CastDetail[]>();
const paginationData = ref<Pagination>();
const limitData = ref<number>(25);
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
		:height="$vuetify.display.height - 180"
		:headers="headers"
		:loading="loading"
		:items-length="paginationData?.totalRecord || 0"
		fixed-header
		hover
		:items-per-page-text="$t('itemsPerPageText')"
		@update:page="paginationHandler({page: $event})"
	>
		<template #top>
			<div class=" d-flex flex-row justify-space-between align-center pa-2 ga-2">
				<v-btn
					variant="tonal"
					rounded
					prepend-icon="mdi-arrow-left-circle"
					:text="$t('back')"
					@click="router.back()"
				/>
				<v-spacer/>
				<div>
					<v-checkbox
						:label="$t('hasEntry')"
						density="compact"
						hide-details
						v-model="filter.hasEntry"
						@update:model-value="updateFilter"
						v-if="filter.status == 'cut'.toLowerCase()"
					/>
				</div>
				<div>
					<v-select
						width="200"
						:label="$t('status')"
						:items="status"
						v-model="filter.status"
						hide-details
						persistent-clear
						clearable
						@update:model-value="updateFilter"
					>
						<template #selection="{item}">
							<div class="d-flex flex-row align-center font-weight-bold text-body-2">
								<div>{{ item.raw.title }}</div>
								<v-icon
									:icon="item.raw.icon"
								/>
							</div>
						</template>
						<template #item="{item, props}">
							<v-list-item
								v-bind="props"
								variant="text"
								:class="`text-${item.raw.color}`"
							>
								<template #prepend>
									<v-icon
										:icon="item.raw.icon"
									/>
								</template>
							</v-list-item>
						</template>
					</v-select>
				</div>
				<div>
					<UtilPickableJewelryCategory
						:multi="false"
						v-model:value="filter.categoryId"
						@update:value="updateFilter"
					/>
				</div>
				<div
				>
					<v-text-field
						width="250"
						:label="$t('search')"
						v-model="filter.search"
						append-inner-icon="mdi-magnify"
						hide-details
						placeholder="កូដគ្រឿង,......"
						@update:model-value="throttleSearch"
					></v-text-field>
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
			<UtilLoading/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.parentCode="{value}">
			<div>{{ value }}</div>
			<div
				class="font-weight-bold text-error mt-2"
				v-if="value"
			>
				<v-icon icon="mdi-alert-decagram-outline"/>&nbsp; គ្រឿងខ្វះ
			</div>
		</template>
		<template #item.status="{value}">
			<CastUtilStatus
				variant="tonal"
				:value
			/>
		</template>
		<template #item.castDetail="{item}">
			<div class="d-flex flex-column ga-1 align-start">
				<LogicCastColor
					:status="item.status"
					#="{color}"
				>
					<v-chip
						variant="elevated"
						class="font-weight-bold"
						:color="color"
					>
						{{ item.remark }}
					</v-chip>
				</LogicCastColor>
				<h4>{{ item.entryNumber }}</h4>
			</div>
		</template>
		<template #item.note="{value}">
			<div class="d-flex flex-row justify-center">
				<UtilNoteView
					:note="value ||  ''"
					height="70"
					width="150"
				/>
			</div>
		</template>
		<template #item.info="{item}">
			<UtilJewelryInformation
				:hide-weight="true"
				:dialog-image="true"
				:show-material="true"
				:item
				:width="350"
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
		<template #item.updatedByProfile="{value, item}">
			<UtilUserCreatedByProfile
				:item="value"
				:date="item.updatedAt"
				:show-time-ago="true"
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
			<span
				v-if="value"
				class="font-weight-bold text-indigo-darken-4"
			>{{ formatNum(value) }}
			</span>
		</template>
		<template #item.statusEntry="{item}">
			<dev-only>
				<div>{{ item.manufacturingStage }}</div>
				<div>{{ item.manufacturingStageStatus }}</div>
			</dev-only>
			<CastUtilCheckHasEntry
				:status=" item.manufacturingStageStatus "
				:step="item.manufacturingStage"
			/>
		</template>
	</v-data-table-server>
</template>

<style scoped>

</style>