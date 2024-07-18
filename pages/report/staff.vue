<script setup lang="ts">
import {useSum} from '@vueuse/math'
import type {Header} from "~/types/type";
import type {MainStaff} from "~/types/report";

defineProps<{
    filter: any
}>()

const items = ref<MainStaff[]>([
	{
		index: 1,
		jewellerId: 54,
		weight: 2008,
		debris: 205,
		loss: 60,
		jewelryIds: [23,58,329],
	},
	{
		index: 2,
		jewellerId: 55,
		weight: 5300,
		debris: 860,
		loss: 10,
	},
	{
		index: 3,
		jewellerId: 57,
		weight: 12000,
		debris: 266,
		loss: 0,
	},
	{
		index: 4,
		jewellerId: 59,
		weight: 8370,
		debris: 266,
		loss: 20,
	},
	{
		index: 5,
		jewellerId: 60,
		weight: 17835,
		debris: 266,
		loss: 90,
	},
	{
		index: 6,
		jewellerId: 68,
		weight: 1200,
		debris: 266,
		loss: 10,
	},
	{
		index: 1,
		jewellerId: 69,
		weight: 2008,
		debris: 205,
		loss: 60,
	},
	{
		index: 2,
		jewellerId: 70,
		weight: 5300,
		debris: 860,
		loss: 10,
	},
	{
		index: 3,
		jewellerId: 80,
		weight: 12000,
		debris: 266,
		loss: 500,
	},
	{
		index: 4,
		jewellerId: 88,
		weight: 8370,
		debris: 266,
		loss: 20,
	},
	{
		index: 5,
		jewellerId: 87,
		weight: 17835,
		debris: 266,
		loss: 90,
	},
	{
		index: 6,
		jewellerId: 86,
		weight: 1200,
		debris: 266,
		loss: 50,
	},
]);
const loading = ref<boolean>(false);
const headers: Header[] = [
	// {
	// 	title: $t('index'),
	// 	key: 'index',
	// 	sortable: false,
	// 	width: 30,
	// 	align: 'center',
	// },
	{
		title: $t('jeweller') + `(x${items.value.length || 0})`,
		key: 'jewellerId',
		sortable: false
	},
	{
		title: $t('quantity'),
		key: 'jewelryIds',
		align: 'center'
	},
	{
		title: $t('weight'),
		key: 'weight',
		
	},
	{
		title: $t('loss') +$t('average'),
		key: 'loss',
		align: 'end',
		width: 180
	},
	{
		title: $t('debris') + ' ' +$t('average'),
		key: 'debris',
		align: 'end',
	},
	{
		title: $t('percent') + ' ' + $t('loss') + ' %',
		key: 'percent',
		align: 'end',
		width: 180,
		value: (item: any) => (item.loss * 100 / item.weight).toFixed(2)
	},
];

const colorWarn = (percent: number) => {
	if (percent < 1.5) {
		return 'success';
	} else if (percent < 3) {
		return 'primary';
	} else if (percent < 5) {
		return 'warning';
	} else {
		return 'red'
	}
}
const staffDetail = (event: any, body: any) => {
	const jewelryIds: number[] = body.item.jewelryIds;
	if (jewelryIds && jewelryIds.length > 0) {
		navigateTo({
			name: 'report-jewelry',
			query: {
				jewelryIds: jewelryIds
			}
		})
	}
}
const total = (fieldName: string) => useSum(items.value.map((element: any) => element[fieldName])).value;

const fetchData = async () => {
}

onMounted(() => {
	useStaff().list();
	fetchData();
})
</script>

<template>
	<div class="d-flex flex-row ">
		<v-sheet class="border-e pa-2" width="">
			<ReportDashboardByStaff
				:border="false"
			/>
		</v-sheet>
		<v-data-table-virtual
			:height="$vuetify.display.height - 247"
			fixed-header
			fixed-footer
			class="font-weight-bold flex-fill"
			hover
			:loading="loading"
			:headers="headers"
			:items="items || []"
			:items-length="items.length"
			:items-per-page-text="$t('itemsPerPageText')"
			return-object
			@click:row.prevent="staffDetail"
		>
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template>
			<template #loading>
				<v-skeleton-loader type="list-item-two-line@2"></v-skeleton-loader>
			</template>
			<template #item.jewellerId="{value}">
				<LogicStaff :id="value" #="{avatarUrl, fullName}">
					<v-card width="230" border elevation="0"
					        class="pa-2 my-1 d-flex flex-row align-center justify-space-between">
						<v-avatar size="40">
							<UtilImage
								:src="avatarUrl"
							/>
						</v-avatar>
						<div class="text-right flex-fill">{{ fullName }}</div>
					</v-card>
				</LogicStaff>
			</template>
			<template #item.jewelryIds="{value}">
				<div v-if="value">
					{{value.length}}
				</div>
				<div v-else>
					0
				</div>
			</template>
			<template #item.loss="{value}">
				<div class="text-error">{{ value }}</div>
			</template>
			<template #item.percent="{value}">
				<div :class="`text-${colorWarn(value)}`"> {{ value }} %</div>
			</template>
			<template #bottom>
				<div class="bg-green-lighten-5 d-flex flex-row align-center justify-space-between pa-3">
					<div>{{$t('weight') + ' ' + $t('total') }}</div>
					<div>
						<div>
							{{ $t('jewelry') }}:
							<v-chip label class="font-weight-bold" color="primary"> {{ total('weight') }}</v-chip>&nbsp;
							{{ $t('debris') +' '+ $t('average')}}:
							<v-chip label class="font-weight-light primary"> {{ total('debris') }}</v-chip>&nbsp;
							{{ $t('loss') }}: <v-chip label> {{ total('loss') }}</v-chip>&nbsp;
							{{ $t('percent') + ' ' + $t('loss') }}: <span
							:class="`text-${colorWarn((total('loss') / total('weight'))*100)}`"> {{ ((total('loss') / total('weight')) * 100).toFixed(2) }}%</span>
						</div>
					</div>
				</div>
			</template>
		</v-data-table-virtual>
	</div>
</template>

<style scoped>

</style>