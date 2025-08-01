<script
	setup
	lang="ts"
>
import {Bar} from "vue-chartjs";
import type {Variant} from "~/types/help";

interface SampleDataPie {
	title: string,
	color: string,
	value: number,
}

const arrayData = defineModel<SampleDataPie[]>('data', {
	required: true,
	default: []
})

withDefaults(defineProps<{
	variant?: Variant,
	label?: string,
}>(), {
	label: $t('label'),
	variant: 'text',
});
// const dataLabels = computed(() => {
// 	return {
// 		display: true,
// 		color: 'white',
// 		font: useChart().scaleFont,
// 		width: 20,
// 		formatter: (value: any, context: any) => {
// 			return (value / context.chart._metasets
// 				[context.datasetIndex].total * 100)
// 				.toFixed(0) + '%';
// 		},
// 	}
// })
const config = computed<any>(() => {
	const data = {
		labels: arrayData.value.map(item => item.title),
		datasets: [
			{
				data: arrayData.value.map(item => item.value),
				backgroundColor: arrayData.value.map(item => item.color),
				borderColor: '#F44336',
			}
		]
	};
	const options = {
		legend: {
			display: false,
		},
		layout: {
			padding: {
				top: 32,
				right: 10,
				bottom: 0,
				left: 0
			}
		},
		responsive: true,
		maintainAspectRatio: false,
		interaction: {
			intersect: false,
			mode: 'index',
		},
		elements: {
			line: {
				fill: false,
				tension: 0.4
			},
			point: {
				hoverRadius: 7,
				radius: 5
			}
		},
		scales: {
			y: {
				display: false,
			}
		},
		plugins: {
			datalabels: {
				align: function (context: any) {
					var value = context.dataset.data[context.dataIndex];
					return value > 0 ? 'end' : 'start';
				},
				anchor: function (context: any) {
					var value = context.dataset.data[context.dataIndex];
					return value > 0 ? 'end' : 'start';
				},
				borderRadius: 4,
				color: 'white',
				backgroundColor: function (context: any) {
					return context.dataset.backgroundColor;
				},
				formatter: Math.round,
				padding: 6,
			},
			legend: {
				display: true,
				position: 'bottom', // 'top', 'left', 'bottom', 'right'
				labels: {
					font: useChart().scaleFont,
					// padding: 10, // Padding around labels
					boxWidth: 20, // Width of the colored box
					boxHeight: 20, // Height of the colored box
					generateLabels: (chart: any) => {
						const data = chart.data;
						if (data.labels.length && data.datasets.length) {
							return [{
								text: `${$t('total') + $t('loss')}: ${formatNumber(sumArray(arrayData.value, 'value'), 'standard', 0)}`,
							}];
						}
						return [];
					}
				}
			},
			tooltip: {
				enabled: true
			}
		},
	};
	
	return {data, options};
});
</script>

<template>
	<ReportDashboardElement
		:border="false"
		:variant
		:height="250"
	>
		<template #default>
			<Bar
				:data="config.data"
				:options="config.options"
			/>
		</template>
	</ReportDashboardElement>
</template>

<style scoped>

</style>