<script
	setup
	lang="ts"
>
import {Pie} from 'vue-chartjs'

const {data: items, status} = await useLazyAsyncData('report-jw-stock', () => useReport().jewelryStock<any>())

const materials = ref([]);

const filter = ref({
	materialCode: null,
	isNet: true,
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
		color: '#FFCC80'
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
				datalabels: {
					display: true,
					color: 'black',
					formatter: (value, context) => {
						return 'hi';
					},
				},
				legend: {
					display: true,
					position: 'left',
					labels: {
						usePointStyle: true,
						font: useChart().scaleFont,
						color: 'black'
					}
				},
			},
			scale: {
				y2: {
					display: true,
					title: {
						display: true,
						callback: function (value) {
							return 'hi'
							
						}
					}
				}
			}
		},
	};
	return config;
});
</script>

<template>
	<div
		class="text-center"
		v-if="status === 'pending'"
	>
		Loading data!!!
	</div>
	<div v-if="status === 'success'">
		<v-row
			dense
			no-gutters
		>
			<v-col cols="4">
				<ReportDashboardElement :height="350">
					<template #top>
						<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">
							<v-icon icon="mdi-safe-square"/>
							<span>{{ $t('currentJewelryStock') }}</span>
						</v-card-title>
						<v-divider/>
					</template>
					<template #default>
						<Pie
							v-if="chartConfig.options && chartConfig.data"
							:data="chartConfig.data"
							:options="chartConfig.options"
						></Pie>
					</template>
					<template #bottom>
						<v-divider/>
						<div class="pa-1 d-flex flex-row align-center justify-space-between">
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
		</v-row>
	</div>
</template>

<style scoped>

</style>