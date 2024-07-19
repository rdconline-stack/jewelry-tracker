<script setup lang="ts">
import Chart from "chart.js/auto";

const config: any = {
	type: 'doughnut',
	data: {
		labels: [],
		datasets: [
			{
				label: $t('weight'),
				data: [],
				backgroundColor: ['#00796B', '#546E7A', '#D32F2F']
			},
		]
	},
	options: {
		responsive: true,
		interaction: {
			intersect: false,
		},
		plugins: {
			legend: true,
			title: {
				display: true,
				text: $t('afterReturnFromJewelry'),
				font: {
					size: 16,
				},
				color: 'indigo',
				padding: {
					top: 15,
					bottom: 15
				}
			},
			tooltip: {
				usePointStyle: true,
			}
		},
	},
}
const fetchData = async () => {
	const data = await useReport().byJewelry();
	if (data) {
		config.data.labels = Object.keys(data).map(k=> $t(k));
		config.data.datasets[0].data = Object.keys(data).map(k => data[k]);
	}
	generateChart();
}


const generateChart = () => {
	new Chart(
		document.getElementById('entryChart') as HTMLCanvasElement,
		config
	)
}
onMounted(async () => {
	await fetchData();
})

</script>

<template>
	<div>
		<v-sheet height="400" min-width="350" border>
			<canvas id="entryChart"></canvas>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>