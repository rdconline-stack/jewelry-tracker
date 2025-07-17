<script
	setup
	lang="ts"
>
import {Doughnut} from 'vue-chartjs'

const config = computed<any>(() => {
	const data = {
		labels: ['progress', 'finished', 'a week sale'],
		datasets: [
			{
				data: [788, 2222, 999],
				backgroundColor: ['#7B1FA2', '#536DFE', '#B0BEC5'],
			}
		]
		
	}
	let delayed;
	const options = {
		animation: {
			onComplete: () => {
				delayed = true;
			},
			delay: (context) => {
				let delay = 0;
				if (context.type === 'data' && context.mode === 'default' && !delayed) {
					delay = context.dataIndex * 300 + context.datasetIndex * 100;
				}
				return delay;
			},
		},
		legend: {
			display: false,
		},
		layout: {
			padding: {
				top: 20,
				right: 10,
				bottom: 20,
				left: 0
			}
		},
		responsive: true,
		maintainAspectRatio: false,
		interaction: {
			intersect: false,
			mode: 'index',
		},
		plugins: {
			datalabels: {
				anchor: 'center',
				borderRadius: 4,
				color: 'white',
				backgroundColor: function (context: any) {
					return context.dataset.backgroundColor;
				},
				formatter: function (value: number, context: any) {
					console.log('value', value);
					console.log('context', context);
					return context.chart.data.labels[context.dataIndex] + '\n ' + formatNum(value, 'compact', 1);
				},
				padding: 6,
			},
			legend: {
				display: false,
				position: 'left', // 'top', 'left', 'bottom', 'right'
				labels: {
					font: useChart().scaleFont,
					boxWidth: 20, // Width of the colored box
					boxHeight: 20, // Height of the colored box
				}
			},
			tooltip: {
				enabled: false
			}
		},
		
	}
	return {data, options};
})
</script>

<template>
	<div>
		<ReportDashboardElement
			:height="$vuetify.display.height - 200"
		>
			<Doughnut
				:data="config.data"
				:options="config.options"
			/>
		</ReportDashboardElement>
	</div>
</template>

<style scoped>

</style>