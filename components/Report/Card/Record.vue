<script
	setup
	lang="ts"
>
import {Bar} from "vue-chartjs";
import {useDate} from "vuetify";
import {ReportDialogFinishedJW} from "#components";

interface ListData {
	finishedAt: Date;
	customerId: number;
	categoryId: number;
	jewelryId: number;
	groupName: string;
	code: string;
	weight: number;
	materialCode: string;
	netLevel: number;
	weightNet: number;
	dayIndex: number;
	metaData?: any
}

interface SummaryItem {
	day: number;
	index: number;
	count: number;
	weight: number;
	weightNet: number;
}


const prop = withDefaults(defineProps<{
	variant: 'all' | string;
	startDate: string;
	endDate: string;
}>(), {
	variant: 'all'
})


const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});

const {getDate, endOfMonth} = useDate();
const daysInMonth = computed(() => {
	return Array.from({length: getDate(endOfMonth(new Date(prop.endDate)))}, (_, i) => i + 1);
})

const groups = ref<any[]>([]);

const filter = ref<any>({
	groupName: null,
	materialCode: ['K', 'KW'],
	isNet: false,
})
// const listDataArray: ListData[] = Array.from({length: 1000}, (_, i) => {
// 	const day = Math.floor(Math.random() * 15) + 1;
// 	const finishedAt = new Date(`2025-10-${String(day).padStart(2, '0')}`)
// 	const netLevel = Math.floor(Math.random() * 100) + 1;// netLevel between 1 and 100
// 	const weight = parseFloat((Math.random() * (3000 - 50) + 50).toFixed(2));
// 	const weightNet = calculateNetWeight(weight, netLevel);
// 	const materialCodeOptions = ['K', 'KW', 'S'];
// 	const groupNameOptions = ['Somnang', 'CEO', 'HEATY'];
//
// 	const materialCode = materialCodeOptions[Math.floor(Math.random() * materialCodeOptions.length)];
// 	const groupName = groupNameOptions[Math.floor(Math.random() * groupNameOptions.length)];
//
// 	return {
// 		index: i + 1,
// 		finishedAt,
// 		customerId: 10 + i,
// 		categoryId: (i % 3) + 1,
// 		jewelryId: 5000 + i + 1,
// 		code: `JWL-${String(i + 1).padStart(3, '0')}`,
// 		weight, // weight between 5 and 15
// 		materialCode,
// 		groupName,
// 		netLevel,
// 		weightNet,
// 		dayIndex: getDate(finishedAt),
// 	}
// });

const responseData = ref<ListData[]>([]);


const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	const {records} = await useJewelry().finished({
		startDate: defaultDateFormat(prop.startDate),
		endDate: defaultDateFormat(prop.endDate),
	});
	if (records) {
		responseData.value = Array.from(records).map((record: any, index: number) => {
			const dayIndex = getDate(new Date(record.finishedAt));
			return {
				index,
				dayIndex,
				categoryId: record.categoryId,
				code: record.jewelryCode,
				customerId: record.customerId,
				finishedAt: record.finishedAt,
				groupName: record.customerGroup,
				jewelryId: record.id,
				materialCode: record.materialCode,
				netLevel: record.netLevel,
				weight: record.updatedWeight,
				weightNet: calculateNetWeight(record.updatedWeight, record.netLevel),
				metaData: {...record},
			}
		});
	}
	loading.value = false;
}

function getDaySummaries(data: typeof responseData.value): SummaryItem[] {
	const triggerDaysByMonth = getDate(new Date(prop.endDate));
	const countDays = Array.from({length: triggerDaysByMonth}, (_, i) => i + 1);
	return countDays.map((day, i) => {
		let filtered = data.filter(item => item.dayIndex === day);
		return {
			day,
			index: i + 1,
			count: filtered.length,
			weight: sumKeys(filtered, ['weight']),
			weightNet: sumKeys(filtered, ['weightNet']),
		};
	});
}

const newArrayData = computed<SummaryItem[]>(() => {
	if (responseData.value.length === 0) return [];
	groups.value = [...new Set(responseData.value.map(l => l.groupName))];
	let filtered = responseData.value ?? []
	if (Array.isArray(filter.value.materialCode) && filter.value.materialCode.length > 0) {
		filtered = filtered.filter(item => filter.value.materialCode.includes(item.materialCode));
	}

	if (typeof filter.value.groupName === 'string' && filter.value.groupName.trim() !== '') {
		filtered = filtered.filter(item => item.groupName === filter.value.groupName);
	}


	return getDaySummaries(filtered);
});

const getByGroup = (group: string) => {
	if (!responseData.value) return [];
	let filtered = responseData.value;
	if (Array.isArray(filter.value.materialCode) && filter.value.materialCode.length > 0) filtered = filtered.filter(item => filter.value.materialCode.includes(item.materialCode));
	return Array.from(filtered).filter(item => item.groupName === group);
}

const tests = ref([])

const chartConfig = computed(() => {

	const config: any = {
		type: 'bar',
		data: {
			labels: daysInMonth.value,
			datasets: [
				{
					label: $t('quantity'),
					data: newArrayData.value.map(n => n.count),
					borderColor: '#263238',
					order: 1,
					yAxisID: 'y'
				},
				{
					label: $t('weight'),
					data: newArrayData.value.map(n => n[filter.value.isNet ? 'weightNet' : 'weight']),
					borderColor: filter.value.isNet ? '#FF6D00' : 'green',
					type: 'line',
					order: 0,
					yAxisID: 'y1',
					datalabels: {
						align: 'end',
						anchor: 'end'
					}
				},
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
					backgroundColor: function (context: any) {
						return context.dataset.borderColor;
					},
					color: 'white',
					font: useChart().label,
					formatter: Math.round,
					padding: 4,
					borderRadius: 4,
				},
				legend: {
					display: true,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: false,
					bodyFont: useChart().scaleFont,
				}

			},

			elements: {
				line: {
					fill: false,
					tension: 0.4
				}
			},

			scales: {
				x: {
					display: true,
					title: {
						display: true,
						color: '#5D4037',
						font: useChart().labelFont
					},
				},
				y: {
					display: false,
					title: {
						display: true,
						color: '#004D40',
						text: $t('weight') + $t('jw'),
						font: useChart().labelFont
					},
					min: 0
				},
				y1: {
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('weight') + $t('jw'),
						font: useChart().labelFont
					},
					ticks: {
						callback: value => formatNum(value, 'compact')
					},
					min: 0
				}
			},

			onClick: (event, elements, chart) => {
				let filteredArray = [];
				if (elements.length > 0) {
					const {index, datasetIndex} = elements[0];
					const label = chart.data.labels[index];
					const value = chart.data.datasets[datasetIndex].data[index];

					if (label) filteredArray = Array.from(responseData.value).filter(item => item.dayIndex === label);
					tests.value = filteredArray;
					component.value = ReportDialogFinishedJW;
					bind.value = {
						prop: {
							items: filteredArray ?? []
						},
						event: {
							close: () => {
								filteredArray = []
								dialog.value = false
							}
						}

					}
					dialog.value = true
					// You can trigger custom logic here, like:
					// navigateTo(`/details/${index}`);
				}
			}
		},
	};
	return config
})
watch(() => prop.startDate, (newValue) => {
	if (newValue) fetchData();
}, {
	deep: true,
	immediate: true,
})
</script>

<template>
	<v-card
		class="w-100"
		elevation="2"
		min-height="200"
	>
		<UtilLoading v-if="loading"/>
		<div v-else>
			<div class="d-flex flex-row justify-center font-weight-bold pa-2">បញ្ចប់គ្រឿងប្រចាំខែ</div>
			<v-divider/>
			<div class="d-flex flex-row ga-2 pa-2">
				<div>
					<v-select
						clearable
						multiple
						:label="$t('material')"
						:items="['K', 'KW', 'S']"
						hide-details
						min-width="180"
						chips
						closable-chips
						v-model="filter.materialCode"
					/>
				</div>
				<div>
					<v-sheet
						class="pl-1 pb-1"
						max-width="1000"
					>
						<v-slide-group
							v-model="filter.groupName"
							center-active
							show-arrows
						>
							<v-slide-group-item
								v-for="n in groups"
								:key="n"
								:value="n"
								v-slot="{ isSelected, toggle }"
							>
								<v-card
									:border="!isSelected"
									variant="tonal"
									class="mr-1 pa-1 text-body-2"
									:color="isSelected ? 'primary' : ''"
									width="180"
									@click="toggle"
								>
									<div class="font-weight-medium">{{ n }}</div>
									<div class="d-flex flex-row justify-start ga-1 align-center">
										{{ $t('total') }}:
										<b>
											{{ formatNum(sumKeys(getByGroup(n), ['weight'])) }}
										</b>
										<v-badge
											content="សុទ្ធ"
											color="primary"
										>
											<v-chip
												size="small"
												color="accent"
												class="font-weight-bold"
											>
												{{ formatNum(sumKeys(getByGroup(n), ['weightNet'])) }}
											</v-chip>
										</v-badge>
									</div>
								</v-card>
							</v-slide-group-item>
						</v-slide-group>
					</v-sheet>
				</div>

				<div>
					<v-switch
						inset
						density="compact"
						color="accent"
						hide-details
						label="សុទ្ធ(24K)"
						v-model="filter.isNet"
					/>
				</div>

			</div>
			<ReportDashboardElement :height="360">
				<Bar
					:data="chartConfig.data"
					:options="chartConfig.options"
				></Bar>
			</ReportDashboardElement>
		</div>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>