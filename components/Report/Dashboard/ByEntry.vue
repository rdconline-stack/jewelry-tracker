<script setup lang="ts">
import Chart from "chart.js/auto";

const prop = withDefaults(defineProps<{
		items?: any,
	}>(),
	{
		items: ref<any>({
			data: {
				labels: [$t('weight') + $t('jewelry'), $t('debris'), $t('loss')],
				datasets: [
					{
						label: $t('weight'),
						data: [22103, 29369, 3093,],
					},
				]
			},
		})
	}
)


const config: any = {
	type: 'doughnut',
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
				text: $t('byEntry'),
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
onMounted(() => {
	new Chart(
		document.getElementById('entryChart') as HTMLCanvasElement,
		config
	)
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