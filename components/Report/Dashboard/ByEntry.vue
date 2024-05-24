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

function adjustRadiusBasedOnData(ctx: any) {
	const v = ctx.parsed.y;
	return v < 10 ? 5
		: v < 25 ? 7
			: v < 50 ? 9
				: v < 75 ? 11
					: 15;
}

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
		
		elements: {
			point: {
				// backgroundColor: colorize(),
				radius: adjustRadiusBasedOnData,
				hoverRadius: 0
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