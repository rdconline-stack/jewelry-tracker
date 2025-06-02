<script
	setup
	lang="ts"
>
import {Bar} from "vue-chartjs";

const prop = defineProps<{
	items: any[]
}>();


const categories = useState<any[]>('jewelryCategories', () => {
	return []
});

const items = computed(() => {
	return (prop.items || []).map((item: any) => {
		const parentCategory = categories.value.find((cat: any) => cat.id == item.jewelryCategoryId);
		return {
			categoryParentId: parentCategory?.parentId ?? item.jewelryCategoryId,
			...item,
		}
	}).sort((a, b) => a.categoryParentId - b.categoryParentId);
})

const jwCategoryIds = computed(() => [...new Set(items.value.map(item => item.categoryParentId))]);

const staffMap = useState<any>('staffMap');
const jewelryCategoryMap = useState<any>('jewelryCategoryMap');

let jewellers: any[] = [];
const entryCategories = computed(() => [...new Set(items.value.map(item => item.entryCategoryId))].filter(e => e));
const grades = computed(() => [...new Set(items.value.map(item => item.grade))].filter(e => e));
const entryCategoryMap = useState<any>('entryCategoryMap');


const filter = ref({
	entryCategory: null,
	grade: null,
});

const config = computed<any>(() => {
	const datasets: any[] = [];
	let itemsFiltered = items.value;
	let setJewellers = [];
	let counts: any[] = [];
	if (filter.value.entryCategory) {
		itemsFiltered = itemsFiltered.filter(item => item.entryCategoryId == filter.value.entryCategory);
	}
	if (filter.value.grade) {
		itemsFiltered = itemsFiltered.filter(item => item.grade == filter.value.grade);
	}
	itemsFiltered.forEach(item => {
		jewellers.push(...(item.jewellerIds || []));
	})
	setJewellers = [...new Set(jewellers)].filter(j => j);
	
	const unsettledJewellers = itemsFiltered.filter(item => item.jewellerIds.length == 0);
	jwCategoryIds.value.forEach((jwId, index) => {
		datasets.push(
			{
				label: jewelryCategoryMap.value ? (jewelryCategoryMap.value[jwId]?.title || 'គ្មានប្រភេទ') : undefined,
				data: setJewellers.map(c => {
					return itemsFiltered
						.filter(item => (item.categoryParentId == jwId) && item.jewellerIds.includes(c))
						.length
				}).concat(itemsFiltered.filter(item => (item.categoryParentId == jwId) && item.jewellerIds.length == 0).length),
				backgroundColor: useChart().color(index),
				borderRadius: 4,
				datalabels: {
					labels: {
						title: null
					}
				},
				pointStyle: 'rectBot',
				order: 1,
				yAxisID: 'y',
				borderSkipped: true,
			},
		);
		
	})
	setJewellers.forEach(jw => {
		counts.push(
			itemsFiltered.filter(item => item.jewellerIds.includes(jw)).length
		)
	});
	counts = counts.concat(unsettledJewellers);
	const toolsTipBody = (item: any) => {
		const jw = setJewellers[item.dataIndex];
		let jewelries = [];
		let displayCodeJw = ''
		if (jw) {
			jewelries = itemsFiltered.filter(item => item.jewellerIds.includes(jw));
			jewelries.forEach((item, index) => {
				displayCodeJw = displayCodeJw + `${index + 1}. ${item.jewelryCode} =>(${item.categoryParentId})\n`
			})
		} else {
			jewelries = itemsFiltered.filter(item => item.jewellerIds.length == 0);
			jewelries.forEach((item, index) => {
				displayCodeJw = displayCodeJw + `${index + 1}. ${item.jewelryCode}\n`
			})
		}
		return displayCodeJw + `សរុប៖ ${jewelries.length}`
	}
	const footer = (tooltipItems: any) => {
		let sum = 0;
		console.log(tooltipItems);
		tooltipItems.forEach(function (tooltipItem: any) {
			sum += tooltipItem.parsed.y;
		});
		return `${$t('total')}: ` + sum;
	};
	return {
		type: 'line',
		data: {
			labels: staffMap.value ? setJewellers.map(jw => staffMap.value[jw]?.fullName || 'Unknown').concat($t('unsettle')) : [],
			datasets
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: true,
				mode: 'index',
			},
			plugins: {
				datalabels: {
					display: true,
					font: useChart().scaleFont,
					color: 'white',
					padding: 4
				},
				legend: {
					display: true,
					labels: {
						usePointStyle: true,
						font: {...useChart().labelFont, weight: 'normal'},
						color: 'black'
					}
				},
				
				tooltip: {
					position: 'nearest',
					display: true,
					titleFont: useChart().scaleFont,
					bodyFont: useChart().scaleFont,
					footerFont: useChart().scaleFont,
					usePointStyle: true,
					callbacks: {
						// afterTitle: (item: any) => toolsTipBody(item[0]),
						footer: footer
					}
				}
				
			},
			scales: {
				x: {
					stacked: true,
					display: true,
					title: {
						display: false,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().labelFont
					},
					ticks: {
						color: 'black',
						font: {...useChart().scaleFont, weight: 'bold'},
					},
					grid: {
						display: true,
						drawOnChartArea: false // only want the grid lines for one axis to show up
					},
				},
				y: {
					stacked: true,
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().labelFont
					},
					ticks: {
						color: 'black',
						font: {...useChart().scaleFont, weight: 'bold'},
					},
					
					min: 0,
					suggestedMin: 0,
					suggestedMax: 10,
					grid: {
						drawOnChartArea: true
					}
				},
			},
		},
	}
})
</script>

<template>
	<ReportDashboardElement :height="420">
		
		<template #top>
			<v-card-title class="d-flex flex-row align-center text-body-2 font-weight-bold ga-2">
				<v-icon icon="mdi-account-tag"/>
				<span>គ្រឿងស្ថិតនៅជាងកំពុងធ្វើ!</span>
				<v-spacer></v-spacer>
			</v-card-title>
			<v-divider/>
		</template>
		<template #default>
			<Bar
				v-if="entryCategoryMap && config.options && config.data"
				:data="config.data"
				:options="config.options"
			></Bar>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row justify-space-between">
				<v-btn-toggle
					color="indigo"
					variant="flat"
					density="comfortable"
					class="border-e"
					v-if="entryCategoryMap"
					divided
					v-model="filter.entryCategory"
				>
					<v-btn
						v-for="category in entryCategories"
						:append-icon="entryCategoryMap[category].icon"
						:value="category"
					>
						{{ entryCategoryMap[category]?.title }}
					</v-btn>
				</v-btn-toggle>
				<v-spacer/>
				<v-btn-toggle
					color="indigo"
					variant="flat"
					density="comfortable"
					class="border-s"
					divided
					v-model="filter.grade"
				>
					<v-btn
						v-for="grade in grades"
						:value="grade"
						:text="grade"
					>
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
	</ReportDashboardElement>
	<!--	<v-data-table-virtual-->
	<!--		:headers="[-->
	<!--			{-->
	<!--				title: 'jewelryCode',-->
	<!--				key: 'jewelryCode'-->
	<!--			},-->
	<!--			{-->
	<!--				title: 'parentCategoryId',-->
	<!--				key: 'categoryParentId'-->
	<!--			},-->
	<!--			{-->
	<!--				title: 'parentCategoryId',-->
	<!--				key: 'jewelryCategoryId'-->
	<!--			}-->
	<!--		]"-->
	<!--		:height="500"-->
	<!--		fixed-header-->
	<!--		:items-->
	<!--	>-->
	<!--		<template #item.categoryParentId="{value}">-->
	<!--			{{ value }}-->
	<!--			<div>{{ jewelryCategoryMap[value].title }}</div>-->
	<!--		</template>-->
	<!--		<template #item.jewelryCategoryId="{value}">-->
	<!--			{{ value }}-->
	<!--			<div>{{ jewelryCategoryMap[value].title }}</div>-->
	<!--		</template>-->
	<!--	</v-data-table-virtual>-->
</template>

<style scoped>

</style>