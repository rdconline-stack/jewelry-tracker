<script
	setup
	lang="ts"
>

import {Scatter} from "vue-chartjs";


const prop = defineProps<{
	items: any[]
}>();
const emit = defineEmits<{
	(e: 'onPrint', items: any[]): void
}>()

const jwCategories = useState<any[]>('jewelryCategories', () => {
	return []
});
const itemsComputed = computed(() => {
	return (prop.items || []).map((item: any) => {
		const parentCategory = jwCategories.value.find((cat: any) => cat.id == item.categoryId);
		return {
			categoryParentId: parentCategory?.parentId ?? item.categoryId,
			...item,
		}
	}).sort((a: any, b: any) => a.categoryParentId - b.categoryParentId);
})


const categories = ref<any[]>([]);
const categoryMap = useState<any[]>('jewelryCategoryMap');
const customerMap = useState<any>('customerMap');
const entryCategoryMap = useState<any>('entryCategoryMap');


const filter = ref({
	categoryId: null,
	productionStep: null,
	stage: null,
	entryCategoryId: null
})
const count = ref({
	jeweller: 0,
	unfinished: 0,
	finished: 0,
})

const productionStep = computed(() => [...new Set(itemsComputed.value.map(item => item.productionStep))])
const entryCategories = computed(() => [...new Set(itemsComputed.value
	.map(item => item.entryCategoryId))]
	.filter(item => item).sort((a, b) => a - b))
const itemFiltered = computed(() => {
	let items = itemsComputed.value;
	if (filter.value.entryCategoryId) {
		items = items.filter(item => item.entryCategoryId == filter.value.entryCategoryId);
	}
	if (filter.value.productionStep) {
		items = items.filter(item => item.productionStep == filter.value.productionStep);
	}
	if (filter.value.categoryId) {
		items = items.filter(item => item.categoryParentId == filter.value.categoryId);
	}
	if (filter.value.stage) {
		items = items.filter(item => item.stage == filter.value.stage);
	}
	return items;
});
const jewellers = computed(() => itemFiltered.value.filter(item => item.isLocked));
const unfinished = computed(() => itemFiltered.value.filter(item => !item.isLocked && item.productionStep != 'FINISHED'));
const finished = computed(() => itemFiltered.value.filter(item => item.productionStep == 'FINISHED'));

function generateData() {
	const values: any[] = [];
	categories.value = [...new Set(itemsComputed.value.map(item => item.categoryParentId).filter(item => item))];
	
	count.value.jeweller = jewellers.value.length;
	count.value.unfinished = unfinished.value.length;
	count.value.finished = finished.value.length;
	
	let xJeweller = 6;
	let yJeweller = 6;
	jewellers.value.forEach(item => {
		values.push({
			x: xJeweller,
			y: yJeweller,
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
	unfinished.value.forEach(item => {
		values.push({
			x: xUnfinished,
			y: yUnfinished,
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
	finished.value.forEach(item => {
		values.push({
			x: xFinished,
			y: yFinished,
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

const backgroundColor = (item: any) => item ? useChart().transparentize(useChart().color(item.categoryId), 0.6) : 'grey';

const data = computed(() => {
	return {
		datasets: [{
			data: generateData(),
			pointRadius: 10,
			borderColor: 'blue',
			backgroundColor: (item: any) => backgroundColor(item.raw),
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

const toolsTipTitle = (items: any) => {
	const categoryId = items[0].raw.categoryParentId;
	const jewelryCode = items[0].raw.jewelryCode;
	let categoryMapped = '';
	if (!categoryId) {
		categoryMapped = 'មិនបានកំណត់ប្រភេទគ្រឿង⚠'
	}
	if (categoryId && categoryMap.value) {
		categoryMapped = categoryMap.value[categoryId]?.title
	}
	
	return `${categoryMapped} \n ${jewelryCode}`
}

const toolsTipFooter = (items: any) => {
	const customerId = items[0].raw.customerId;
	const materialCode = items[0].raw.materialCode;
	const netLevel = items[0].raw.netLevel;
	let customerGroup = '';
	let customerName = '';
	if (customerMap.value) {
		customerGroup = customerMap.value[customerId]?.group
		customerName = customerMap.value[customerId]?.name
	}
	
	return `${materialCode}-${netLevel}% \n ${customerGroup}-${customerName}`
}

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
					formatter: (value: any, context: any) => {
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
						title: (items: any) => toolsTipTitle(items),
						label: (item: any) => $t('weight') + ':' + item.raw.weight,
						footer: (items: any) => toolsTipFooter(items)
					}
				}
			}
		}
	}
})

function onPrint(items: any[]) {
	emit('onPrint', items);
}
</script>

<template>
	<ReportDashboardElement :height="390">
		<template #top>
			<div class="d-flex flex-row justify-space-between">
				<v-spacer/>
				<v-sheet
					class="bg-transparent position-absolute"
					width="900"
				>
					<div class="d-flex justify-space-between mt-14 px-5">
						<v-btn
							variant="text"
							density="compact"
							icon="mdi-printer"
							@click="onPrint(jewellers)"
						></v-btn>
						<v-btn
							variant="text"
							density="compact"
							icon="mdi-printer"
							@click="onPrint(unfinished)"
						></v-btn>
						<v-btn
							variant="text"
							density="compact"
							icon="mdi-printer"
							@click="onPrint(finished)"
						></v-btn>
					</div>
				</v-sheet>
				<v-btn-toggle
					v-if="entryCategories && entryCategoryMap"
					class="ml-1 mt-1"
					border
					divided
					selected-class="font-weight-bold bg-secondary"
					density="compact"
					v-model="filter.entryCategoryId"
					@update:model-value="filter.categoryId=null"
				>
					<v-btn
						v-for="entryCategoryId in entryCategories"
						:value="entryCategoryId"
					><span class="text-caption">{{
							entryCategoryId > 0 ? entryCategoryMap[entryCategoryId].title : 'ចាក់ពុម្ភរួច'
						}}</span>
					</v-btn>
				</v-btn-toggle>
				<v-spacer/>
			</div>
		</template>
		<template #default>
			<Scatter
				v-if=" chartConfig.options && chartConfig.data"
				:data="chartConfig.data"
				:options="chartConfig.options"
			></Scatter>
		</template>
		<template #bottom>
			<div class="text-center pb-1 pl-1">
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
						>{{ categoryMap[categoryId].description }}
						</span>
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
	
	</ReportDashboardElement>
</template>

<style scoped>

</style>