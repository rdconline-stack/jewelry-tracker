<script
	setup
	lang="ts"
>


import {Pie} from "vue-chartjs";

const prop = defineProps<{
	summary: any
}>()

const dataLabels = computed(() => {
	return {
		display: true,
		color: 'white',
		font: useChart().scaleFont,
		formatter: (value: any, context: any) => {
			let percentage = (value / context.chart._metasets
				[context.datasetIndex].total * 100)
				.toFixed(2) + '%';
			return context.chart.data.labels[context.dataIndex] + '\n' + percentage + '\n' + formatNumber(value, 'standard', 0);
		},
	}
})
const chartConfig = computed(() => {
	const root: any = {
		title: 'root',
		stock: prop.summary.weightRoot,
		color: '#7986CB'
	};
	const jw: any = {
		title: 'jw',
		stock: prop.summary.weightJewelry,
		color: '#7CB342'
	}
	const debris: any = {
		title: 'debris',
		stock: prop.summary.castWeightDebris,
		color: '#F57C00'
	}
	const loss: any = {
		title: 'loss',
		stock: prop.summary.castWeightTotalLoss,
		color: '#D50000'
	}
	const config: any = {
		type: 'doughnut',
		data: {
			labels: [$t(root.title), $t(jw.title), $t(debris.title), $t(loss.title)],
			datasets: [
				{
					label: $t('weight'),
					backgroundColor: [root.color, jw.color, debris.color, loss.color],
					data: [root.stock, jw.stock, debris.stock, loss.stock],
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
				htmlLegend: {
					// ID of the container to put the legend in
					containerID: 'legend-container',
				},
				datalabels: dataLabels.value,
				legend: {
					display: true,
					position: 'left', // 'top', 'left', 'bottom', 'right'
					labels: {
						font: useChart().scaleFont,
						boxWidth: 20, // Width of the colored box
						boxHeight: 20, // Height of the colored box
						generateLabels: (chart: any) => {
							const data = chart.data;
							if (data.labels.length && data.datasets.length) {
								return [...data.labels.map((label: any, i: number) => {
									const meta = chart.getDatasetMeta(0);
									const style = meta.controller.getStyle(i);
									
									return {
										text: `${label}: ${formatNumber(data.datasets[0].data[i], 'standard', 0)}`,
										fillStyle: style.backgroundColor,
										strokeStyle: style.borderColor,
										lineWidth: style.borderWidth,
										hidden: !chart.getDataVisibility(i),
										index: i
									};
								}), {
									text: `ប្រើប្រាស់: ${formatNumber(prop.summary.weightActual, 'standard', 0)}`,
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
			
		},
	};
	return config;
});
</script>

<template>
	<div>
		<ReportDashboardElement :height="250">
			<template #default>
				<Pie
					v-if="chartConfig.options && chartConfig.data"
					:data="chartConfig.data"
					:options="chartConfig.options"
				></Pie>
			</template>
		</ReportDashboardElement>
	</div>
</template>

<style scoped>

</style>