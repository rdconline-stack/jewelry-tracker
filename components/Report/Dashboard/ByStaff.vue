<script setup lang="ts">
import Chart from "chart.js/auto";

const prop = withDefaults(defineProps<{
		items: any,
	}>(),
	{
		items: ref<any>({
			data: {
				labels: ['ថៃ', 'ថេង', 'គីមហាប់', 'ទេព', 'លីម', 'ណែត', 'ម៉ារ៉ាឌី', 'ហៀប', 'រុន', 'ម៉េងទាង', 'ឡុង', 'សៅវឌី', 'ហេង', 'សុវណ្ណះ', 'រ៉េត', 'លាងលី', 'ធី', 'ចន្ថា', 'សិដ្ឋ', 'ដេត', 'សុផាណាល់', 'រស្មី', 'សំណាង', 'សំណាង', 'ចក', 'ភក្តី'],
				datasets: [
					{
						label: $t('weight'),
						data: [22103, 29369, 3093, 24199, 20821, 30655, 10783, 18490, 26893],
						backgroundColor: '#4527A0'
					},
					{
						label: $t('debris'),
						data: [2480, 2662, 314, 1772, 2479, 2587, 858, 1898, 2843],
						backgroundColor: '#BF360C'
					},
					{
						label: $t('loss'),
						data: [141, 242, 31, 248, 175, 290, 79, 172, 235],
						borderWidth: 2,
						backgroundColor: '#FFB74D'
						
					}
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
	type: 'bar',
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
onMounted(() => {
	new Chart(
		document.getElementById('staffChart') as HTMLCanvasElement,
		config
	)
})
</script>

<template>
	<v-sheet width="947" border>
		<canvas id="staffChart"></canvas>
	</v-sheet>
</template>

<style scoped>

</style>