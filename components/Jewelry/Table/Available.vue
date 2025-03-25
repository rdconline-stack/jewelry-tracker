<script
	setup
	lang="ts"
>

import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";

defineProps({
	height: Number
});
const jewelries = ref<any[]>([]);
const currentFilter = ref<any>({
	page: 1,
	limit: 10,
	isFinished: false
});

const serverPagination = ref<Pagination | any>({});
const headers: Header[] = [
	{title: $t('index'), align: 'center', key: 'index', sortable: false, width: 20},
	{title: $t('type') + '/' + $t('orderNumber'), align: 'start', key: 'type', sortable: false, minWidth: '50'},
	{title: $t('updatedAt'), align: 'start', key: 'updatedAt', sortable: false},
	{title: $t('jewelryInfo'), align: 'start', key: 'code'},
	{title: $t('photo'), align: 'center', key: 'photo', sortable: false},
	{
		title: $t('labourCost'),
		align: 'center',
		key: 'estimatedLaborCost',
		sortable: false,
		value: (item: any) => {
			return item.estimatedLaborCost ? `${formatNumber(item.estimatedLaborCost)}$` : $t('unsettle')
		}
	},
	{
		title: $t('weightInit'),
		align: 'start',
		key: 'weight',
		sortable: false,
		minWidth: '120',
		value: (e: any) => {
			const initWeight: number = e.initWeight;
			const updatedWeight: number = e.updatedWeight;
			return {
				initWeight, updatedWeight
			}
		}
	},
	{title: `${$t('size')} & ${$t('material')}`, align: 'end', key: 'size', sortable: false},
	{title: '', align: 'end', key: 'action', sortable: false}
]

const loading = ref(false);
const totalRecord = ref<Number>(0);
const onFetchData = async (filter: any) => {
	loading.value = true;
	currentFilter.value = {...currentFilter.value, ...filter};
	const {records, pagination} = await useJewelry().list({...currentFilter.value});
	jewelries.value = records;
	serverPagination.value = pagination;
	loading.value = false
	if (jewelries.value && jewelries.value.length) {
		totalRecord.value = pagination.totalRecord
	}
}
const handlePagination = (event: any) => {
	const filter = useUtil().handlePageChange(event, currentFilter.value);
	onFetchData(filter);
}
defineExpose({
	onFetchData
})
onMounted(() => {
	useCustomer().list();
})
</script>

<template>
	<v-data-table-server
		:headers="headers"
		:height="(height || $vuetify.display.height - 185)"
		:loading
		:items="jewelries"
		:items-length="serverPagination.totalRecord || 0"
		:items-per-page="serverPagination.limit || 25"
		:items-per-page-text="$t('itemsPerPageText')"
		@update:itemsPerPage="handlePagination({limit: $event})"
		@update:page="handlePagination({page: $event})"
		@update:sortBy="handlePagination({sortBy: $event})"
		fixed-header
		hover
		item-value="id"
	>
		<template #loading>
			<v-skeleton-loader type="table-row@2"></v-skeleton-loader>
		</template>
		<!--    filter-->
		<template #top>
			<client-only>
				<JewelryFilterAvailable
					v-model:loading="loading"
					@search="onFetchData"
				/>
			</client-only>
			<v-divider></v-divider>
		</template>
		<!--    no data-->
		<template #no-data>
			<UtilEmpty
				:title="$t('noData')"
			/>
		</template>
		<!--    data-->
		<template #item.type="{item}">
			<v-badge
				:model-value="item.isLocked"
				icon="mdi-lock"
			>
				
				<v-chip
					label
					class="font-weight-bold"
					:color="item.isManufacturing ? 'orange' : 'indigo'"
				>
					{{ item.isManufacturing ? $t('manufacturing') : $t('repairing') }}
				</v-chip>
				{{ item.manufacturerData }}
			</v-badge>
			<div class="text-body-2 pt-2 text-indigo font-weight-bold">{{ item.orderNumber }}</div>
		</template>
		<template #item.updatedAt="{value, item}">
			<UtilDateView
				class="text-caption"
				format="DD/MM/YY hh:mm"
				:date="value"
				:show-day="true"
			/>
			<div v-if="item.manufacturingStage">
				<v-icon icon="mdi-history"/>
				៖
				<b class="text-body-2">
					<LogicEntryCategory
						:id="Number(item.entryCategoryId)"
						#default="{title, color}"
						v-if="item.entryCategoryId"
					>
						<span :class="[`text-${color}`, 'text-caption']">{{ title }}</span>
					</LogicEntryCategory>
					<span
						v-else
						class="text-primary"
					>{{ $t(item.manufacturingStage) }}</span>
				</b>
			</div>
		</template>
		<template #item.code="{item}">
			<div class="d-flex flex-column ga-1">
				<strong>{{ item.code }}</strong>
				<strong
					v-if="item.referenceCode"
					class="text-caption"
				>Ref: {{ item.referenceCode }}</strong>
				<LogicCustomer
					:id="item.customerId"
					#="{group, customerName, color}"
				>
					<div class="text-caption ">
						<b :class="`text-${color}`">{{ group }}-</b>
						<span>{{ customerName }}</span>
					</div>
				</LogicCustomer>
			</div>
		</template>
		<template #item.photo="{item}">
			<div class="d-flex flex-row justify-center my-1">
				<UtilPhotos
					:src="`${(item.samplePhotos || []).join(';')};${item.avatarUrl}`"
					:height="80"
					:width="110"
				/>
			</div>
		</template>
		<template #item.weight="{item, value}">
			<div class="d-flex flex-column ga-1">
				<div>{{ $t('init') }}៖ <b class="text-indigo-darken-4">{{ formatNum(value.initWeight) }}</b></div>
				<div class="d-flex flex-row ga-1">
					<pre>{{ $t('current') }}៖</pre>
					<b :class="item.manufacturingStageStatus === 'BROKEN' ? '' :'text-indigo-accent-4'">{{
							formatNum(value.updatedWeight)
						}}</b>
					<span
						class="text-error"
						v-if="item.manufacturingStageStatus === 'BROKEN'"
					>(ខូច)</span>
				</div>
			
			</div>
		</template>
		<template #item.size="{item}">
			<div class="d-flex flex-column align-center">
				<UtilMaterialView
					:code="item.materialCode"
					:level="item.netLevel"
				/>
				<strong>{{ item.grade }} - {{ item.size }}</strong>
			</div>
		</template>
		<template #item.action="{item}">
			<slot
				name="action"
				:item="item"
			></slot>
		</template>
	</v-data-table-server>
</template>

<style scoped>

</style>