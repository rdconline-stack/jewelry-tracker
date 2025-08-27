<script
	setup
	lang="ts"
>

const resourceData = ref([
	{
		label: 'progress',
		qty: 25,
		value: 5003
	},
	{
		label: 'finished',
		qty: 15,
		value: 10838
	},
	{
		label: 'error',
		qty: 20,
		value: 23332
	}
])

const config = computed<any>(() => {
	const data = {
		labels: resourceData.value.map(item => item.label),
		datasets: [
			{
				data: resourceData.value.map(item => item.value),
				backgroundColor: ['#7B1FA2', '#536DFE', '#B0BEC5'],
				returns: (ctx: any) => {
					jsonLog(ctx)
				},
				datalabels: {
					listeners: {
						click: function (context: any) {
							jsonLog(resourceData.value[context.dataIndex]);
						}
					}
				}
			}
		]
		
	}
	const options = {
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
				formatter: function (value: number, ctx: any) {
					console.log(ctx)
					return ctx.chart.data.labels[ctx.dataIndex]
						+ '\n' + $t('quantity') + ':' + resourceData.value[ctx.dataIndex].qty
						+ '\n' + $t('weight') + ':' + formatNum(value, 'compact', 1);
				},
				padding: 10,
			},
			legend: {
				display: true,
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
		<!--		<ReportDashboardElement-->
		<!--			:height="$vuetify.display.height - 135"-->
		<!--		>-->
		<!--			<Pie-->
		<!--				:data="config.data"-->
		<!--				:options="config.options"-->
		<!--			/>-->
		<!--		</ReportDashboardElement>-->
	</div>
</template>

<style scoped>

</style>