<script setup lang="ts">
import Chart from "chart.js/auto";
import {adjustRadiusBasedOnData} from "~/types/report";
import {useMax} from "@vueuse/math";

// const colorize = () => {
// 	return (ctx: any) => {
// 		const v = prop.items.value.data.labels[ctx.parsed.x];
// 		return v < -5 ? '#D60000'
// 			: v < 0 ? '#EF9A9A'
// 				: v < 5 ? '#FFE0B2'
// 					: v < 12 ? '#C5E1A5'
// 						: '#0358B6';
// 	};
// };


const max = ref()
const config: any = {
	type: 'line',
	data: {
		labels: [],
		datasets: [
			{
				label: $t('quantity') + $t('jewelry'),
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
				text: $t('activeStaffEntry'),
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
				usePointStyle: false,
			}
		},

		elements: {
			point: {
				// backgroundColor: colorize(),
				radius: adjustRadiusBasedOnData,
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
				suggestedMax: max.value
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

const generatedChart = () => {
	new Chart(
		document.getElementById('staffEntryActiveChart') as HTMLCanvasElement,
		config
	)
}
const fetchData = async () => {
	const data = await useReport().entryActive();
	if (data) {
		max.value = useMax(data.map((a: any) => a.active)).value;
		max.value +=  3;
		config.options.scales.y.suggestedMax = max.value
		data.forEach((d: any) => {
			config.data.labels.push(d.staff)
			config.data.datasets[0].data.push(d.active)
		})
	}
	generatedChart();
}
onMounted(async () => {
	await fetchData()
})
</script>

<template>
	<v-sheet height="400" min-width="700" border>
		<canvas id="staffEntryActiveChart"></canvas>
	</v-sheet>
</template>

<style scoped>

</style>