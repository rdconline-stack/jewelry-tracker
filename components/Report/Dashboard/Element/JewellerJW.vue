<script
	setup
	lang="ts"
>
import {Bar} from 'vue-chartjs';

const categories = useState<any[]>('entryCategories');
const jewelryCategoryMap = useState<any>('jewelryCategoryMap');

const {
	data: items,
	status
} = await useLazyAsyncData(
	'report-entry-detail-progress',
	() => useReport().entryInProgress()
);

const chartConfig = computed(() => {
	let weightElement: any = {
		label: $t('weight'),
		data: [],
		borderColor: useChart().color(5),
		borderWidth: 2,
		pointStyle: 'rect',
		pointRadius: 5,
		pointHoverRadius: 10,
		capBezierPoints: true,
		cubicInterpolationMode: '',
		borderJoinStyle: 'bevel',
		stepped: false,
		borderCapStyle: 'butt',
		tension: 0.3,
		type: 'line',
		order: 0,
		yAxisID: 'y2'
	}
	const datasets: any[] = [
		weightElement
	];
	
	if (status.value === 'success') {
		if (items.value.records && items.value.records.length > 0) {
			const jewelryCategoryIds = [...new Set(items.value.records.map(item => item.jewelryCategoryId))];
			jewelryCategoryIds.forEach((jewelryCategoryId, index) => {
				datasets.push(
					{
						label: jewelryCategoryMap.value[jewelryCategoryId]?.title || '',
						data: categories.value.map(c => {
							return items.value.records
								.filter(item => (item.jewelryCategoryId == jewelryCategoryId) && item.entryCategoryId == c.id)
								.length
						}),
						backgroundColor: useChart().color(index),
						borderRadius: 4,
						pointStyle: 'rectBot',
						order: 1,
						yAxisID: 'y',
						borderSkipped: true,
					},
				);
				weightElement.data = categories.value.map(c => {
					return items.value.records
						.filter(item => item.entryCategoryId == c.id)
						.reduce((acc, next) => acc + next.weightJeweller, 0)
				})
			})
			
		}
	}
	const config: any = {
		type: 'bar',
		data: {
			labels: categories.value ? categories.value.map(cat => cat.title) : [],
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
				legend: {
					display: true,
					labels: {
						usePointStyle: true,
						font: useChart().scaleFont,
						color: 'black'
					}
				},
				tooltip: {
					display: true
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
			scales: {
				x: {
					stacked: true,
					maxTicksLimit: 15,
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				},
				y: {
					display: true,
					stacked: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().labelFont
					},
					suggestedMin: 0,
					suggestedMax: 10,
					min: 0,
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				},
				y2: {
					type: 'linear', // only linear but allow scale type registration. This allows extensions to exist solely for log scale for instance
					position: 'right',
					reverse: false,
					title: {
						display: true,
						color: 'black',
						text: $t('weight') + $t('jw'),
						font: useChart().scaleFont
					},
					maxRotation: 25,
					ticks: {
						maxTicksLimit: 15,
						callback: function (value) {
							return formatNumber(value, "compact", 0);
						},
						type: 'linear',
						color: 'black',
						z: 1,
						showLabelBackdrop: true
					},
					grid: {
						drawOnChartArea: true // only want the grid lines for one axis to show up
					}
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
			<v-card-title class="text-body-2 d-flex flex-row ga-2 align-center bg-pink-lighten-5">
				<v-icon icon="mdi-progress-wrench"/>
				<b>{{ $t('jewellerJW') }}</b>
			</v-card-title>
			<v-divider></v-divider>
		</template>
		<template #default>
			<div
				v-if="status === 'pending'"
				class="pt-3 text-center"
			>Loading data!!!
			</div>
			<Bar
				v-if="status === 'success' && chartConfig.options && chartConfig.data"
				:data="chartConfig.data"
				:options="chartConfig.options"
			></Bar>
		</template>
	</ReportDashboardElement>
</template>

<style scoped>

</style>