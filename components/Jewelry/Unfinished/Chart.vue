<script
	setup
	lang="ts"
>
import ChartRefresh from "~/components/Report/ChartRefresh.vue";
import {Bar} from "vue-chartjs";
import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	items: any[];
}>();

const colorDays = (countedDay: number) => {
	if (countedDay > 9) {
		return '#E53935'
	}
	if (countedDay > 7) {
		return '#E57373'
	}
	if (countedDay > 5) {
		return '#FFB74D'
	}
	if (countedDay > 4) {
		return '#FFCC80'
	}
	if (countedDay > 3) {
		return '#FFE0B2'
	}
	if (countedDay > 2) {
		return '#D4E157'
	}
	if (countedDay > 1) {
		return '#A5D6A7'
	}
	if (countedDay > 0) {
		return '#43A047'
	}
	return '#BDBDBD'
};
const warnTexts = [
	{
		title: 'ក្រោម 1 ថ្ងៃ',
		color: '#43A047',
	},
	{
		title: 'លើស1-2ថៃ្ង',
		color: '#A5D6A7'
	},
	{
		title: 'លើស2-3ថៃ្ង',
		color: '#D4E157'
	},
	{
		title: 'លើស3-4ថៃ្ង',
		color: '#FFE0B2'
	},
	{
		title: 'លើស4-5ថៃ្ង',
		color: '#FFCC80'
	},
	{
		title: 'លើស5-7ថៃ្ង',
		color: '#FFB74D'
	},
	{
		title: 'លើស7-9ថៃ្ង',
		color: '#E57373'
	},
	{
		title: 'លើស9ថៃ្ង ទៅ⚠',
		color: '#E53935'
	}
]


const chartConfig = computed(() => {
	if (!prop.items) {
		return {}
	}
	const sortItems = prop.items.sort((a: any, b: any) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
	const datasets =
		[
			{
				pointRadius: 5,
				pointHoverRadius: 10,
				data: sortItems
					.map((jw) => {
						const days = useUtil().calculateDuration(new Date(jw.updatedAt), new Date()).days;
						return days === 0 ? 1 : days;
					}),
				// backgroundColor: colorDays(1);
				backgroundColor: sortItems
					.map((jw) => {
						const days = useUtil().calculateDuration(new Date(jw.updatedAt), new Date()).days;
						return colorDays(days)
					}),
			},
		];
	const config: any = {
		type: 'bar',
		data: {
			labels: sortItems.map(jw => jw.jewelryCode),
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
				// title: {
				// 	display: true,
				// 	text: `${$t('title.jewelryDeadline')} ( ${sortItems.length} )`,
				// 	font: useChart().titleFont
				// },
				legend: {
					display: false,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					enabled: false,
					external: function (context) {
						// Tooltip Element
						let tooltipEl = document.getElementById('chartjs-tooltip');
						
						
						// Create element on first render
						if (!tooltipEl) {
							tooltipEl = document.createElement('v-card');
							tooltipEl.id = 'chartjs-tooltip';
							tooltipEl.innerHTML = '<table></table>';
							document.body.appendChild(tooltipEl);
						}
						
						// Hide if no tooltip
						const tooltipModel = context.tooltip;
						if (tooltipModel.opacity === 0) {
							tooltipEl.style.opacity = 0;
							return;
						}
						
						// Set caret Position
						tooltipEl.classList.remove('above', 'below', 'no-transform');
						if (tooltipModel.yAlign) {
							tooltipEl.classList.add(tooltipModel.yAlign);
						} else {
							tooltipEl.classList.add('no-transform');
						}
						tooltipEl.classList.add('bg-blue-lighten-4', 'border-sm', 'rounded-lg')
						
						function getBody(bodyItem) {
							return bodyItem.lines;
						}
						
						// Set Text
						if (tooltipModel.body) {
							const titleLines = tooltipModel.title || [];
							const bodyLines = tooltipModel.body.map(getBody);
							const jewelry = sortItems.find(jw => jw.jewelryCode === titleLines[0]);
							const img = `<img src="${useImageUrl(jewelry.avatarUrl, 150, 150)}" />`;
							
							let innerHtml = '<thead>';
							
							titleLines.forEach(function (title) {
								innerHtml += '<tr><th>' + title + '</th></tr>';
							});
							innerHtml += '</thead><tbody>';
							
							bodyLines.forEach(function (body, i) {
								// const colors = tooltipModel.labelColors[i];
								innerHtml += `<tr><td align="center">${jewelry.customerGroup}, ${$t('deadline')} ${body} ${$t('day')}</td></tr>`;
								innerHtml += '<tr><td align="center">' + img + '</td></tr>';
							});
							innerHtml += '</tbody><tfoot>';
							innerHtml += '<tr><td align="center">'
								+ $t('updatedAt')
								+ ': '
								+ useDateFormat(jewelry.updatedAt, 'DD/MM/YY hh:mm').value
								+ '</td></tr>';
							innerHtml += '<tr><td align="center">'
								+ $t('status')
								+ ': '
								+ $t(jewelry.stage)
								+ ', '
								+ $t(jewelry.stageStatus)
								+ '</td></tr>';
							
							let tableRoot = tooltipEl.querySelector('table');
							tableRoot.innerHTML = innerHtml;
						}
						
						const position = context.chart.canvas.getBoundingClientRect();
						
						// Display, position, and set styles for font
						tooltipEl.style.opacity = 1;
						tooltipEl.style.position = 'absolute';
						const maxLeft = position.width + window.pageXOffset - 250;
						const left = Math.min(position.left + window.pageXOffset + tooltipModel.caretX, maxLeft);
						const top = position.top + window.pageYOffset + 100;
						tooltipEl.style.left = left + 'px';
						tooltipEl.style.top = top + 'px';
						tooltipEl.style.padding = tooltipModel.padding + 'px ' + tooltipModel.padding + 'px';
						tooltipEl.style.pointerEvents = 'none';
					}
				}
			},
			scales: {
				x: {
					ticks: {
						display: false,
					},
					title: {
						display: true,
						color: 'orange-darken',
						text: $t('jw') + ' x ' + prop.items.length,
						font: useChart().titleFont
					}
				},
				y: {
					tricks: {
						display: true,
						color: 'black',
						font: useChart().titleFont
					},
					offset: true,
					display: true,
					font: useChart().labelFont,
					title: {
						color: 'indigo',
						display: true,
						text: 'ចំនួនថ្ងៃអសកម្ម',
						font: useChart().titleFont
					},
				}
			},
			onClick: (e) => {
				// const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
				// emit('pointClick', jewelry);
			}
		},
	};
	return config;
});
const options = {
	// legends: {
	// 	display: false
	// },
	responsive: true,
	maintainAspectRatio: false
}
</script>

<template>
	<v-sheet
		:height="$vuetify.display.height -125"
		class="overflow-y-auto pa-1"
	>
		<ChartRefresh
			:border="true"
			:show-btn="false"
			:height="750"
			header-class="pa-1  d-flex align-center ga-1"
			width="100%"
		>
			<template #header-left>
				<v-icon icon="mdi-alert-box-outline"/>
				<span>ក្រាបអសកម្មភាពគ្រឿង</span>
			</template>
			<template #header-right>
				<v-card class="pa-1 d-flex ga-1">
					<v-chip
						variant="flat"
						v-for="warn in warnTexts"
						:color="warn.color"
						:text="warn.title"
						tile
						label
					></v-chip>
				</v-card>
			</template>
			<template #default>
				<Bar
					v-if="chartConfig.options && chartConfig.data"
					:data="chartConfig.data"
					:options="chartConfig.options"
				></Bar>
			</template>
		</ChartRefresh>
	</v-sheet>
</template>

<style scoped>

</style>