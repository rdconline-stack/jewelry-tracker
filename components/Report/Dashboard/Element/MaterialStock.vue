<script
	setup
	lang="ts"
>
import {Pie} from 'vue-chartjs'

const {data: items, status} = await useLazyAsyncData('report-jw-stock', () => useReport().jewelryStock<any>())

const materials = ref<any[]>([]);

const filter = ref({
	materialCode: 'K',
	isNet: true,
	showTL: true,
})

let total = 0;
const dataLabels = computed(() => {
	const notation = filter.value.showTL ? 'compact' : 'standard';
	return {
		display: true,
		color: 'white',
		font: useChart().scaleFont,
		formatter: (value, context) => {
			let percentage = (value / context.chart._metasets
				[context.datasetIndex].total * 100)
				.toFixed(2) + '%';
			return context.chart.data.labels[context.dataIndex] + '\n' + percentage + '\n' + formatNumber(value, notation, 0);
		},
	}
})
const chartConfig = computed(() => {
	const jeweller: any = {
		title: 'jeweller',
		stock: 0,
		color: '#7986CB'
	};
	const notFinished: any = {
		title: 'notFinished',
		stock: 0,
		color: '#F57C00'
	}
	const finished: any = {
		title: 'finished',
		stock: 0,
		color: '#7CB342'
	}
	let filteredItems: any[] = [];
	
	if (status.value === 'success' && items.value.summary && items.value.summary.length > 0) {
		filteredItems = items.value.summary;
		materials.value = [...new Set(filteredItems.map(s => s.materialCode))]
		if (filter.value.materialCode) {
			filteredItems = filteredItems.filter(item => item.materialCode == filter.value.materialCode)
		}
		total = filteredItems.reduce((acc, next) => acc + next[filter.value.isNet ? 'netWeight' : 'weight'], 0)
		jeweller.stock = filteredItems
			.filter(item => item.isLocked == true && item.isFinished == false)
			.reduce((acc, next) => acc + next[filter.value.isNet ? 'netWeight' : 'weight'], 0);
		notFinished.stock = filteredItems
			.filter(item => item.isLocked == false && item.isFinished == false)
			.reduce((acc, next) => acc + next[filter.value.isNet ? 'netWeight' : 'weight'], 0);
		finished.stock = filteredItems
			.filter(item => item.isFinished == true)
			.reduce((acc, next) => acc + next[filter.value.isNet ? 'netWeight' : 'weight'], 0);
	}
	const config: any = {
		type: 'pie',
		data: {
			labels: [$t(jeweller.title), $t(notFinished.title), $t(finished.title)],
			datasets: [
				{
					label: $t('weight'),
					backgroundColor: [jeweller.color, notFinished.color, finished.color],
					data: [jeweller.stock, notFinished.stock, finished.stock],
					borderAlign: 'inner',
					borderJoinStyle: 'miter',
				}
			]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
				
			},
			plugins: {
				htmlLegend: {
					// ID of the container to put the legend in
					containerID: 'legend-container',
				},
				datalabels: dataLabels.value,
				legend: {
					display: true,
					position: 'left', // 'top', 'left', 'bottom', 'right'
					labels: {
						font: useChart().scaleFont,
						// padding: 10, // Padding around labels
						boxWidth: 20, // Width of the colored box
						boxHeight: 20, // Height of the colored box
						generateLabels: (chart) => {
							const data = chart.data;
							if (data.labels.length && data.datasets.length) {
								return [...data.labels.map((label, i) => {
									const meta = chart.getDatasetMeta(0);
									const style = meta.controller.getStyle(i);
									
									return {
										text: `${label}: ${formatNumber(data.datasets[0].data[i], filter.value.showTL ? 'compact' : 'standard', 0)}`,
										fillStyle: style.backgroundColor,
										strokeStyle: style.borderColor,
										lineWidth: style.borderWidth,
										hidden: !chart.getDataVisibility(i),
										index: i
									};
								}), {
									text: `${$t('total')}: ${formatNumber(total, filter.value.showTL ? 'compact' : 'standard', 0)}`,
								}];
							}
							return [];
						}
					}
				},
				tooltip: {
					enabled: false
				}
			},
			
		},
	};
	return config;
});
const printDialog = ref(false);
const printItems = ref<any[]>([]);
const onPrintPreview = (items: any[]) => {
	printItems.value = items;
	printDialog.value = true;
}
</script>

<template>
	
	<v-dialog
		v-model="printDialog"
		width="1000"
	>
		<PrintUnfinishedJewelry :items="printItems"/>
	</v-dialog>
	<v-row
		dense
		no-gutters
	>
		<v-col cols="4">
			<ReportDashboardElement :height="381">
				<template #top>
					<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">
						<v-icon icon="mdi-safe-square"/>
						<span>{{ $t('currentJewelryStock') }}</span>
					</v-card-title>
					<v-divider/>
				</template>
				<template #default>
					<div
						class="text-center"
						v-if="status === 'pending'"
					>
						Loading data!!!
					</div>
					<Pie
						v-if=" status === 'success' && chartConfig.options && chartConfig.data"
						:data="chartConfig.data"
						:options="chartConfig.options"
					></Pie>
				</template>
				<template #bottom>
					<v-divider/>
					<div
						class="pa-1 d-flex flex-row align-center ga-4 justify-space-between"
						v-if="status === 'success'"
					>
						<v-btn-toggle
							color="indigo"
							border
							density="compact"
							divided
							variant="elevated"
							v-model="filter.materialCode"
						>
							<v-btn :value="null">{{ $t('all') }}</v-btn>
							<v-btn
								v-for="material in materials"
								:value="material"
							>
								{{ material }}
							</v-btn>
						</v-btn-toggle>
						<v-spacer/>
						<v-switch
							inset
							class=" font-weight-bold"
							color="indigo"
							v-model="filter.showTL"
							density="compact"
							label="TL"
							hide-details
						></v-switch>
						<v-switch
							class="text-deep-orange font-weight-bold"
							color="deep-orange"
							v-model="filter.isNet"
							density="compact"
							label="24K"
							hide-details
						></v-switch>
					</div>
				</template>
			</ReportDashboardElement>
		</v-col>
		<v-col
			cols="8"
			class="pl-1"
		>
			<ReportDashboardElementStockSpare
				v-if="status === 'success'"
				:items="items.records"
				@onPrint="onPrintPreview"
			/>
			<!--			<ReportDashboardElement :height="350">-->
			<!--				<template #top>-->
			<!--					<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">-->
			<!--						<v-icon icon="mdi-safe-square"/>-->
			<!--						<span>{{ $t('currentJewelryStock') }}</span>-->
			<!--					</v-card-title>-->
			<!--					<v-divider/>-->
			<!--				</template>-->
			<!--				<template #default>-->
			<!--					<div-->
			<!--						class="text-center"-->
			<!--						v-if="status === 'pending'"-->
			<!--					>-->
			<!--						Loading data!!!-->
			<!--					</div>-->
			<!--					<Pie-->
			<!--						v-if=" status === 'success' && chartConfig.options && chartConfig.data"-->
			<!--						:data="chartConfig.data"-->
			<!--						:options="chartConfig.options"-->
			<!--					></Pie>-->
			<!--				</template>-->
			<!--				<template #bottom>-->
			<!--					<v-divider/>-->
			<!--					<div-->
			<!--						class="pa-1 d-flex flex-row align-center ga-4 justify-space-between"-->
			<!--						v-if="status === 'success'"-->
			<!--					>-->
			<!--						<v-btn-toggle-->
			<!--							color="indigo"-->
			<!--							border-->
			<!--							density="compact"-->
			<!--							divided-->
			<!--							variant="elevated"-->
			<!--							v-model="filter.materialCode"-->
			<!--						>-->
			<!--							<v-btn :value="null">{{ $t('all') }}</v-btn>-->
			<!--							<v-btn-->
			<!--								v-for="material in materials"-->
			<!--								:value="material"-->
			<!--							>-->
			<!--								{{ material }}-->
			<!--							</v-btn>-->
			<!--						</v-btn-toggle>-->
			<!--						<v-spacer/>-->
			<!--						<v-switch-->
			<!--							inset-->
			<!--							class=" font-weight-bold"-->
			<!--							color="indigo"-->
			<!--							v-model="filter.showTL"-->
			<!--							density="compact"-->
			<!--							label="TL"-->
			<!--							hide-details-->
			<!--						></v-switch>-->
			<!--						<v-switch-->
			<!--							class="text-deep-orange font-weight-bold"-->
			<!--							color="deep-orange"-->
			<!--							v-model="filter.isNet"-->
			<!--							density="compact"-->
			<!--							label="24K"-->
			<!--							hide-details-->
			<!--						></v-switch>-->
			<!--					</div>-->
			<!--				</template>-->
			<!--			</ReportDashboardElement>-->
		</v-col>
	</v-row>
</template>

<style scoped>

</style>