<script setup lang="ts">
import type {Header} from "~/types/type";
interface JewellerWeight {
    jewellerId?: number;
    totalCount: number;
    totalProgress: number;
    totalWeightAdded: number;
    totalWeightInit: number;
    totalWeightRemaining: number;
    totalWeightUpdate: number;
    totalWeightLoss: number;
    totalLossNet: number;
}
defineProps<{
    filter: any
}>();
const headers: Header[] = [
	{
		title: $t('jeweller'),
		key: 'jewellerId',
		sortable: false
	},
	{
		title: $t('quantity'),
		key: 'totalCount',
		align: 'center'
	},
	{
		title: $t('weightTotal'),
		key: 'totalWeightInit',
		
	},
	{
		title: $t('weightUpdate'),
		key: 'totalWeightUpdate',
		align: 'end',
	},
	{
		title: $t('remnant'),
		key: 'totalWeightRemaining',
		align: 'end',
	},
	{
		title: $t('loss') +$t('average'),
		key: 'totalWeightLoss',
		align: 'end',
		width: 180
	},
	{
		title: $t('percent') + ' ' + $t('loss') + ' %',
		key: 'averageLossNet',
		align: 'end',
		width: 180,
		value: (item: any) => (item.averageLossNet).toFixed(2)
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
};
const items = ref<JewellerWeight[]>([]);
provide('reportJewellers', items);
const summary = ref<any>({});
const loading = ref<boolean>(false);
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
};
const refStaffReport = ref();
const fetchData = async () => {
    const {records, summary: sum} = await useReport().serviceJeweller();
    items.value = records;
    summary.value = sum;
    refStaffReport.value.generateVisual();
}
onMounted( () => {
	fetchData();
})
</script>

<template>
	<div class="d-flex flex-row ">
		<v-sheet class="border-e pa-2" width="">
			<ReportDashboardByStaff ref="refStaffReport"/>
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
			<template #item.totalCount="{value}">
					{{value}}
			</template>
			<template #item.totalWeightRemaining="{value}">
				<div class="text-error">{{ value }}</div>
			</template>
			<template #item.totalWeightLoss="{value}">
				<div class="text-error">{{ value }}</div>
			</template>
			<template #item.averageLossNet="{value}">
				<div :class="`text-${colorWarn(value)}`"> {{ value }} %</div>
			</template>
			<template #bottom>
				<div class="bg-green-lighten-5 d-flex flex-row align-center justify-space-between pa-3">
					<div>{{$t('weight') + ' ' + $t('total') }}</div>
                    <div>{{$t('jeweller')}}: x{{items?.length}}</div>
					<div>
						<div>
							{{ $t('jewelry') }}:
							<v-chip label class="font-weight-bold" color="primary"> {{ summary?.totalWeightInit }}</v-chip>&nbsp;
							{{ $t('remnant') }}:
							<v-chip label class="font-weight-light primary"> {{ summary?.totalWeightRemaining }}</v-chip>&nbsp;
							{{ $t('loss') }}: <v-chip label> {{ summary?.totalWeightLoss }}</v-chip>&nbsp;
							{{ $t('percent') + ' ' + $t('loss') }}: <span
							:class="`text-${colorWarn(summary?.averageLossNet)}`"> {{ (summary?.averageLossNet || 0).toFixed(2) }}%</span>
						</div>
					</div>
				</div>
			</template>
		</v-data-table-virtual>
	</div>
</template>

<style scoped>

</style>