<script
	setup
	lang="ts"
>
import {Line} from "vue-chartjs";
import {useDateFormat} from "@vueuse/core";
import {useDate} from "vuetify";


const {getDate, startOfMonth, endOfMonth} = useDate();
const date = useDate();
const startDate = ref(startOfMonth(new Date()));
const endDate = ref(new Date());
const show24K = defineModel(false);
const {
	data: items,
	status,
	refresh
} = await useLazyAsyncData('cast-daily-weight', () => useReport().lossCastDaily({
	startDate: useDateFormat(startDate.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(endDate.value, 'YYYY-MM-DD').value,
	isNet: show24K.value
}));

const showCompact = ref(true);

const chartConfig = computed(() => {
	const notation = showCompact.value ? 'compact' : 'standard';
	const useElement = {
		label: $t('use'),
		data: [],
		backgroundColor: useChart().CHART_COLORS.primary,
		borderColor: useChart().CHART_COLORS.primary,
		borderWidth: 1.8,
		pointStyle: false,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: false,
		showLine: true,
		cubicInterpolationMode: 'monotone',
		tension: 0.8,
		datalabels: {
			align: 'center',
			anchor: 'center'
		}
	};
	const rootElement = {
		label: $t('root'),
		data: [],
		backgroundColor: useChart().CHART_COLORS.purple,
		borderColor: useChart().CHART_COLORS.purple,
		borderWidth: 1.8,
		pointStyle: false,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: false,
		showLine: true,
		cubicInterpolationMode: 'monotone',
		tension: 1,
		datalabels: {
			align: 'center',
			anchor: 'center'
		}
	};
	const jwElement = {
		label: $t('jw'),
		data: [],
		backgroundColor: useChart().CHART_COLORS.green,
		borderColor: useChart().CHART_COLORS.green,
		borderWidth: 1.8,
		pointStyle: false,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: false,
		showLine: true,
		cubicInterpolationMode: 'monotone',
		tension: 1,
		datalabels: {
			align: 'center',
			anchor: 'center'
		}
	};
	const shakeElement = {
		type: 'bar',
		label: $t('loss') + $t('shake'),
		data: [],
		backgroundColor: useChart().transparentize(useChart().CHART_COLORS.red, 0.8),
		borderColor: useChart().CHART_COLORS.red,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: true,
		cubicInterpolationMode: 'monotone',
		tension: 0.5,
		datalabels: {
			align: 'center',
			anchor: 'center'
		},
		yAxisID: 'y2'
	};
	const debrisElement = {
		type: 'bar',
		label: $t('loss') + $t('debris'),
		data: [],
		backgroundColor: useChart().transparentize(useChart().CHART_COLORS.primary, 0.8),
		borderColor: useChart().CHART_COLORS.primary,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: true,
		cubicInterpolationMode: 'monotone',
		tension: 0.5,
		datalabels: {
			align: 'center',
			anchor: 'center'
		},
		yAxisID: 'y2'
	};
	const cutLossElement = {
		type: 'bar',
		label: $t('cut') + $t('loss'),
		data: [],
		backgroundColor: useChart().transparentize(useChart().CHART_COLORS.primary, 0.8),
		borderColor: useChart().CHART_COLORS.primary,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: true,
		cubicInterpolationMode: 'monotone',
		tension: 0.5,
		datalabels: {
			align: 'center',
			anchor: 'center'
		},
		yAxisID: 'y2'
	};
	const rootLossElement = {
		type: 'bar',
		label: $t('cut') + $t('root') + $t('loss'),
		data: [],
		backgroundColor: useChart().transparentize(useChart().CHART_COLORS.blue, 0.8),
		borderColor: useChart().CHART_COLORS.blue,
		pointRadius: 5,
		pointHoverRadius: 8,
		fill: true,
		cubicInterpolationMode: 'monotone',
		tension: 0.5,
		datalabels: {
			align: 'center',
			anchor: 'center'
		},
		yAxisID: 'y2'
	}
	const monthday: any[] = [];
	const daysCurrently = [];
	for (let i = 1; i <= getDate(endOfMonth(new Date())); ++i) {
		monthday.push(i.toString());
	}
	
	for (let i = 1; i <= getDate(new Date()); ++i) {
		daysCurrently.push(i.toString());
	}
	if (status.value === 'success') {
		if (items.value.records && items.value.records.length > 0) {
			useElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.weightActual, 0)
			);
			rootElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.weightRoot, 0)
			);
			jwElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.weightJewelry, 0)
			);
			debrisElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.castWeightDebris, 0)
			);
			shakeElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.weightShakeLoss, 0)
			);
			cutLossElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.weightCutLoss, 0)
			)
			rootLossElement.data = daysCurrently.map(d => items.value.records
				.filter(item => getDate(new Date(item.reportDate)) == d)
				.reduce((acc, next) => acc + next.weightRootLoss, 0)
			)
			
		}
	}
	const datasets = [
		useElement,
		rootElement,
		jwElement,
		shakeElement,
		debrisElement,
		// cutLossElement,
		rootLossElement
	];
	
	
	const config: any = {
		
		type: 'line',
		data: {
			labels: monthday,
			datasets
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
					backgroundColor: function (context) {
						return context.dataset.borderColor;
					},
					color: 'white',
					font: useChart().label,
					formatter: (value) => formatNumber(value, notation, 1),
					padding: 4
				},
				legend: {
					display: true,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					enabled: false,
					display: false,
					bodyFont: useChart().scaleFont,
				}
				
			},
			
			elements: {
				line: {
					fill: true,
					tension: 0.4
				}
			},
			scales: {
				x: {
					stacked: true,
					display: true,
					beginAtZero: true,
					title: {
						display: true,
						color: '#5D4037',
						text: $t('daysOf') + $t(date.format(endDate.value, 'month').toLowerCase()),
						font: useChart().labelFont
					},
					ticks: {
						display: true,
						color: '#5D4037',
						text: $t('daysOf') + $t(date.format(endDate.value, 'month').toLowerCase()),
						font: {...useChart().labelFont, weight: 'bold'}
					},
				},
				y: {
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().labelFont
					},
					suggestedMin: 0,
					suggestedMax: 50,
					min: 0,
					ticks: {
						callback: function (value) {
							return formatNumber(value, "compact", 0);
						},
						type: 'linear',
						color: 'black',
					},
				},
				y2: {
					stacked: true,
					type: 'linear', // only linear but allow scale type registration. This allows extensions to exist solely for log scale for instance
					position: 'right',
					reverse: false,
					title: {
						display: true,
						color: useChart().CHART_COLORS.red,
						text: $t('weight') + $t('loss'),
						font: useChart().scaleFont
					},
					maxRotation: 25,
					ticks: {
						callback: function (value) {
							return formatNumber(value);
						},
						type: 'linear',
						color: useChart().CHART_COLORS.red,
						z: 1,
					},
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				}
			},
			
			
		},
	};
	return config;
});
watch(() => show24K.value, () => {
	refresh()
})

</script>

<template>
	<ReportDashboardElement :height="380">
		<template #top>
			<v-card-title class="d-flex flex-row ga-2 align-center text-body-2 py-0">
				<v-icon icon="mdi-fireplace"/>
				<b>{{ $t('cast') }}</b>
				<v-spacer></v-spacer>
				<v-switch
					color="warning"
					density="compact"
					label="24k"
					v-model="show24K"
					hide-details
					inset
					@update:model-value="refresh"
				></v-switch>
				<v-checkbox
					color="indigo"
					class="ma-0 pa-0 text-body-2 font-italic"
					density="comfortable"
					:label="$t('compact')"
					hide-details
					v-model="showCompact"
				/>
			</v-card-title>
			<v-divider></v-divider>
		</template>
		<template #default>
			<div
				v-if="status === 'pending'"
				class="pt-3 text-center"
			>
				Loading data!!
			</div>
			<Line
				v-if="status === 'success' && chartConfig.options && chartConfig.data"
				:data="chartConfig.data"
				:options="chartConfig.options"
			></Line>
		</template>
	</ReportDashboardElement>
</template>

<style scoped>

</style>