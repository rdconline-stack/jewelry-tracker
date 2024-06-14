<script setup lang="ts">
import Chart from "chart.js/auto";
import {adjustRadiusBasedOnData, sampleActiveStaffs} from "~/types/report";

const prop = withDefaults(defineProps<{
		items?: any,
	}>(),
	{
		items: ref<any>({
			data: {
				labels: sampleActiveStaffs,
				datasets: [
					{
						label: $t('entry'),
						data: [4,10,16,4,11],
						backgroundColor: '#4527A0'
					},
				]
			},
		})
	}
)
const colorize = () => {
	return (ctx: any) => {
		const v = prop.items.value.data.labels[ctx.parsed.x];
		return v < -5 ? '#D60000'
			: v < 0 ? '#EF9A9A'
				: v < 5 ? '#FFE0B2'
					: v < 12 ? '#C5E1A5'
						: '#0358B6';
	};
};




const config: any = {
	type: 'line',
	data: prop.items.value.data,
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
				usePointStyle: true,
			}
		},
		
		elements: {
			point: {
				backgroundColor: colorize(),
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
				suggestedMax: 25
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
onMounted(() => {
	new Chart(
		document.getElementById('staffEntryActiveChart') as HTMLCanvasElement,
		config
	)
})
</script>

<template>
	<v-sheet height="400" min-width="700" border>
		<canvas id="staffEntryActiveChart"></canvas>
	</v-sheet>
</template>

<style scoped>

</style>