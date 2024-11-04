<script
	setup
	lang="ts"
>

import {Scatter} from "vue-chartjs";


const prop = defineProps<{
	items: any[]
}>();

const categories = ref([]);
const categoryMap = useState<any[]>('jewelryCategoryMap');
const customerMap = useState('customerMap');
const filter = ref({
	categoryId: null
})
const count = ref({
	jeweller: 0,
	unfinished: 0,
	finished: 0,
})

function generateData() {
	const values = [];
	let itemFiltered = prop.items;
	categories.value = [...new Set(prop.items.map(item => item.categoryId).filter(item => item))];
	if (filter.value.categoryId) {
		itemFiltered = itemFiltered.filter(item => item.categoryId == filter.value.categoryId);
	}
	const jewellers = itemFiltered.filter(item => item.isLocked);
	const unfinished = itemFiltered.filter(item => !item.isLocked && item.productionStep != 'FINISHED');
	const finished = itemFiltered.filter(item => item.productionStep == 'FINISHED');
	
	count.value.jeweller = jewellers.length;
	count.value.unfinished = unfinished.length;
	count.value.finished = finished.length;
	
	let xJeweller = 6;
	let yJeweller = 6;
	jewellers.forEach(item => {
		values.push({
			x: xJeweller,
			y: yJeweller,
			// x: useChart().randomNumber(5, 195),
			// y: useChart().randomNumber(5, 180),
			weight: item.weight,
			jewelryCode: item.code,
			categoryId: item.categoryId,
			materialCode: item.materialCode,
			netLevel: item.netLevel,
			customerId: item.customerId,
		})
		xJeweller = xJeweller + 9.5;
		if (xJeweller >= 200) {
			xJeweller = 6
			yJeweller = yJeweller + 11;
		}
	})
	let xUnfinished = 206;
	let yUnfinished = 6;
	unfinished.forEach(item => {
		values.push({
			x: xUnfinished,
			y: yUnfinished,
			// x: useChart().randomNumber(205, 395),
			// y: useChart().randomNumber(5, 180),
			weight: item.weight,
			jewelryCode: item.code,
			categoryId: item.categoryId,
			materialCode: item.materialCode,
			netLevel: item.netLevel,
			customerId: item.customerId,
		})
		xUnfinished = xUnfinished + 9.5;
		if (xUnfinished >= 400) {
			xUnfinished = 206
			yUnfinished = yUnfinished + 11;
		}
	})
	let xFinished = 406;
	let yFinished = 6;
	finished.forEach(item => {
		values.push({
			x: xFinished,
			y: yFinished,
			// x: useChart().randomNumber(405, 595),
			// y: useChart().randomNumber(5, 180),
			weight: item.weight,
			jewelryCode: item.code,
			categoryId: item.categoryId,
			materialCode: item.materialCode,
			netLevel: item.netLevel,
			customerId: item.customerId,
		})
		xFinished = xFinished + 9.5;
		if (xFinished >= 600) {
			xFinished = 406
			yFinished = yFinished + 11;
		}
	})
	
	
	return values;
}


const data = computed(() => {
	return {
		datasets: [{
			data: generateData(),
			pointRadius: 10,
			borderColor: 'blue',
			backgroundColor: (item) => {
				return item.raw.categoryId ? useChart().transparentize(useChart().color(item.raw.categoryId), 0.6) : 'grey'
			},
			borderWidth: 0.1,
			pointStyle: 'rectRounded'
		}]
	};
})

const annotation1 = computed(() => {
	return {
		type: 'box',
		backgroundColor: 'rgba(255, 245, 157, 0.2)',
		font: useChart().labelFont,
		xMin: 0,
		xMax: 200,
		
		yMin: 0,
		yMax: 200,
		
		label: {
			content: $t('jeweller') + ` (${count.value.jeweller} ${$t('jw')})`,
			position: {
				x: 'center',
				y: 'start'
			}
		}
	}
});
const annotation2 = computed(() => {
	return {
		type: 'box',
		backgroundColor: 'rgba(188, 170, 164, 0.2)',
		xMin: 200,
		xMax: 400,
		yMin: 0,
		yMax: 200,
		font: useChart().labelFont,
		label: {
			content: $t('notFinished') + ` (${count.value.unfinished} ${$t('jw')})`,
			position: {
				x: 'center',
				y: 'start'
			}
		}
	}
});
const annotation3 = computed(() => {
	return {
		type: 'box',
		backgroundColor: 'rgba(165, 214, 167, 0.2)',
		xMin: 400,
		xMax: 600,
		yMin: 0,
		yMax: 200,
		label: {
			font: useChart().labelFont,
			content: $t('finished') + ` (${count.value.finished} ${$t('jw')})`,
			position: {
				x: 'center',
				y: 'start'
			}
		}
	}
});


const chartConfig = computed(() => {
	return {
		type: 'scatter',
		data: data.value,
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: true,
				mode: 'index',
			},
			layout: {},
			elements: {
				boxAnnotation: {
					borderWidth: 0,
					label: {
						drawTime: 'beforeDatasetsDraw',
						display: true,
					}
				}
			},
			scales: {
				x: {
					display: true,
					beginAtZero: true,
					max: 600,
					min: 0,
					grid: {
						drawTicks: false,
						color: 'transparent'
					},
					ticks: {
						display: false
					},
					
				},
				y: {
					display: true,
					beginAtZero: true,
					max: 200,
					min: 0,
					grid: {
						drawTicks: false,
						color: 'transparent'
					},
					ticks: {
						display: false
					},
				}
			},
			plugins: {
				legend: {
					display: false
				},
				datalabels: {
					display: false,
					font: useChart().label,
					formatter: (value, context) => {
						console.log('value', value)
						console.log('context', context)
						// let percentage = (value / context.chart._metasets
						// 	[context.datasetIndex].total * 100)
						// 	.toFixed(2) + '%';
						return context.dataIndex + 1;
					},
				},
				annotation: {
					common: {
						drawTime: 'beforeDraw'
					},
					annotations: {
						annotation1: annotation1.value,
						annotation2: annotation2.value,
						annotation3: annotation3.value,
					}
				},
				tooltip: {
					mode: 'nearest',
					intersect: true,
					usePointStyle: false,
					footerMarginTop: 10,
					titleFont: useChart().scaleFont,
					bodyFont: useChart().scaleFont,
					footerFont: useChart().scaleFont,
					callbacks: {
						title: (items) => categoryMap.value ? categoryMap.value[items[0].raw.categoryId]?.title : 'Undefined',
						afterTitle: (item) => item[0].raw.jewelryCode,
						label: (item) => $t('weight') + ':' + item.raw.weight,
						footer: (items) => `${items[0].raw.materialCode}-${items[0].raw.netLevel}%` + '\n' + customerMap.value ? customerMap.value[items[0].raw.customerId]?.group : '' + '-' + customerMap.value ? customerMap.value[items[0].raw.customerId]?.name : ''
					}
				}
			}
		}
	}
})

</script>

<template>
	<ReportDashboardElement :height="390">
		<template #default>
			<Scatter
				v-if=" chartConfig.options && chartConfig.data"
				:data="chartConfig.data"
				:options="chartConfig.options"
			></Scatter>
		</template>
		<template #bottom>
			<div class="text-center pb-3">
				<v-btn-toggle
					density="compact"
					border
					divided
					v-model="filter.categoryId"
				>
					<v-btn
						density="compact"
						size="x-small"
						v-for="categoryId in categories"
						
						:key="categoryId"
						:value="categoryId"
					>
						<span
							class="text-caption font-weight-bold"
							v-if="categoryMap && categoryId"
						>{{ categoryMap[categoryId].title }}
						</span>
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
	
	</ReportDashboardElement>
</template>

<style scoped>

</style>