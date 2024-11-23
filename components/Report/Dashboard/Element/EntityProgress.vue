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
const {
	data: items,
	status,
	refresh
} = await useLazyAsyncData('dashboard-daily-count', () => useReport().manufacturingDailyTrackingCount({
	startDate: useDateFormat(startDate.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(endDate.value, 'YYYY-MM-DD').value,
}));

const showLabel = ref(false);

const chartConfig = computed(() => {
	const datasets = [
		{
			label: $t('cut'),
			data: [5, 1],
			borderColor: useChart().CHART_COLORS.blue,
			borderWidth: 1.8,
			pointStyle: true,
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
		}
	];
	
	const monthday = [];
	const labels = [];
	for (let i = 1; i <= getDate(endOfMonth(new Date())); ++i) {
		monthday.push(i.toString());
	}
	for (let i = 1; i <= getDate(new Date()); ++i) {
		labels.push(i.toString());
	}
	
	// if (status.value === 'success') {
	// 	if (items.value && items.value.length > 0) {
	// 		const steps = [...new Set(items.value.map(item => item.step))];
	// 		steps.forEach((step, stepIndex) => {
	// 			datasets.push(
	// 				{
	// 					label: $t(step.toLowerCase()),
	// 					data: labels.map(l => {
	// 						return items.value
	// 							.filter(item => (getDate(new Date(item.startedDate)) == l) && (item.step == step))
	// 							.reduce((acc, next) => acc + next.jewelryCount, 0);
	// 					}),
	// 					borderColor: useChart().color(stepIndex),
	// 					borderWidth: 1.8,
	// 					pointStyle: true,
	// 					pointRadius: 5,
	// 					pointHoverRadius: 8,
	// 					fill: false,
	// 					showLine: true,
	// 					cubicInterpolationMode: 'monotone',
	// 					tension: 0.8,
	// 					datalabels: {
	// 						align: 'center',
	// 						anchor: 'center'
	// 					}
	// 				}
	// 			)
	// 		});
	// 	}
	//
	// }
	//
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
					display: showLabel.value,
					backgroundColor: function (context) {
						return context.dataset.borderColor;
					},
					color: 'white',
					font: useChart().label,
					formatter: Math.round,
					padding: 4
				},
				legend: {
					display: true,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: true,
					bodyFont: useChart().scaleFont,
				}
				// tooltip: {
				// 	enabled: false,
				// 	external: function (context) {
				// 		// Tooltip Element
				// 		let tooltipEl = document.getElementById('chartjs-tooltip');
				//
				//
				// 		// Create element on first render
				// 		if (!tooltipEl) {
				// 			tooltipEl = document.createElement('v-card');
				// 			tooltipEl.id = 'chartjs-tooltip';
				// 			tooltipEl.innerHTML = '<table></table>';
				// 			document.body.appendChild(tooltipEl);
				// 		}
				//
				// 		// Hide if no tooltip
				// 		const tooltipModel = context.tooltip;
				// 		if (tooltipModel.opacity === 0) {
				// 			tooltipEl.style.opacity = String(0);
				// 			return;
				// 		}
				//
				// 		// Set caret Position
				// 		tooltipEl.classList.remove('above', 'below', 'no-transform');
				// 		if (tooltipModel.yAlign) {
				// 			tooltipEl.classList.add(tooltipModel.yAlign);
				// 		} else {
				// 			tooltipEl.classList.add('no-transform');
				// 		}
				// 		tooltipEl.classList.add('bg-blue-lighten-4', 'border-sm', 'rounded-lg')
				//
				// 		function getBody(bodyItem) {
				// 			return bodyItem.lines;
				// 		}
				//
				// 		// Set Text
				// 		if (tooltipModel.body) {
				// 			const titleLines = tooltipModel.title || [];
				// 			const bodyLines = tooltipModel.body.map(getBody);
				// 			const jewelry = sortItems.find(jw => jw.jewelryCode === titleLines[0]);
				// 			const img = `<img src="${useImageUrl(jewelry.avatarUrl, 150, 150)}" />`;
				//
				// 			let innerHtml = '<thead>';
				//
				// 			titleLines.forEach(function (title) {
				// 				innerHtml += '<tr><th>' + title + '</th></tr>';
				// 			});
				// 			innerHtml += '</thead><tbody>';
				//
				// 			bodyLines.forEach(function (body, i) {
				// 				// const colors = tooltipModel.labelColors[i];
				// 				innerHtml += `<tr><td align="center">${jewelry.customerGroup}, ${$t('deadline')} ${body} ${$t('day')}</td></tr>`;
				// 				innerHtml += '<tr><td align="center">' + img + '</td></tr>';
				// 			});
				// 			innerHtml += '</tbody><tfoot>';
				// 			innerHtml += '<tr><td align="center">'
				// 				+ $t('updatedAt')
				// 				+ ': '
				// 				+ useDateFormat(jewelry.updatedAt, 'DD/MM/YY hh:mm').value
				// 				+ '</td></tr>';
				// 			innerHtml += '<tr><td align="center">'
				// 				+ $t('status')
				// 				+ ': '
				// 				+ $t(jewelry.stage)
				// 				+ ', '
				// 				+ $t(jewelry.stageStatus)
				// 				+ '</td></tr>';
				//
				// 			let tableRoot = tooltipEl.querySelector('table');
				// 			tableRoot.innerHTML = innerHtml;
				// 		}
				//
				// 		const position = context.chart.canvas.getBoundingClientRect();
				//
				// 		// Display, position, and set styles for font
				// 		tooltipEl.style.opacity = String(1);
				// 		tooltipEl.style.position = 'absolute';
				// 		const maxLeft = position.width + window.pageXOffset - 250;
				// 		const left = Math.min(position.left + window.pageXOffset + tooltipModel.caretX, maxLeft);
				// 		const top = position.top + window.pageYOffset + 100;
				// 		tooltipEl.style.left = left + 'px';
				// 		tooltipEl.style.top = top + 'px';
				// 		tooltipEl.style.padding = tooltipModel.padding + 'px ' + tooltipModel.padding + 'px';
				// 		tooltipEl.style.pointerEvents = 'none';
				// 	}
				// }
			},
			
			elements: {
				line: {
					fill: true,
					tension: 0.4
				}
			},
			scales: {
				x: {
					display: true,
					title: {
						display: true,
						color: '#5D4037',
						text: $t('daysOf') + $t(date.format(endDate.value, 'month').toLowerCase()),
						font: useChart().labelFont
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
					min: 0
				}
			},
			
			onClick: (e) => {
				useUtil().testJson(e);
				// const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
				// emit('pointClick', jewelry);
			}
		},
	};
	return config;
});


</script>

<template>
	<ReportDashboardElement :height="380">
		<template #top>
			<v-card-title class="d-flex flex-row ga-2 align-center text-body-2 py-0">
				<v-icon icon="mdi-progress-star"/>
				<b>{{ $t('afterCut') }}</b>
				<v-spacer></v-spacer>
				<v-checkbox
					color="indigo"
					class="ma-0 pa-0 text-body-2 font-italic"
					density="comfortable"
					:label="$t('showLabel')"
					hide-details
					v-model="showLabel"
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