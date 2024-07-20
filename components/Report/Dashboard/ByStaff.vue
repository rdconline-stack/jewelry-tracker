<script setup lang="ts">
import Chart from "chart.js/auto";
import {sampleStaffs} from "~/types/report";

const config: any = {
	type: 'bar',
	data: {
		labels: [],
		datasets: [
			{
				label: '',
				data: [],
				backgroundColor: '#4527A0'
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
				text: $t('byStaff'),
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

		elements: {
			point: {
				hoverRadius: 0
			}
		},
		scales: {
			y: {
				stacked: true,
				display: true,
				title: {
					display: true,
					text: $t('weight'),
					style: 'italic',
					padding: {
						left: 15
					},
				},
				suggestedMin: 0,
				suggestedMax: 35000
			},
			x: {
				stacked: true,
				display: true,
				title: {
					display: true,
					text: $t('staff'),
					padding: {
						left: 15
					},
				},
			},
		}
	},
}
const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	const data = await useReport().weightStaff();
	if (data) {
		config.data.labels = Object.keys(data).map(k => $t(k));

		generateVisual();
	}
	loading.value = false
}
const generateVisual = () => {
	new Chart(
		document.getElementById('staffChart') as HTMLCanvasElement,
		config
	)
}

onMounted(async() => {
	await fetchData()
})
</script>

<template>
	<v-sheet height="400" min-width="780">
		<canvas id="staffChart"></canvas>
	</v-sheet>
</template>

<style scoped>

</style>