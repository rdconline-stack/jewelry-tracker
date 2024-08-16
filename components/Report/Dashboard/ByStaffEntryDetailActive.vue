<script setup lang="ts">
import Chart from "chart.js/auto";
import {useMax} from "@vueuse/math";

const reports = inject<any[]>('reportJewellers');
let chart = null;
const chartId = `staffActive${new Date().getTime()}`;
const datasets = [
    {
        label: 'quantity',
        key: 'totalCount',
        color: 'rgb(0, 0, 255, 0.5)',
    },
];
const max = ref()
const config: any = {
	type: 'line',
	data: {
		labels: [],
		datasets: [
			{
				label: $t('quantity') + $t('jewelry'),
				data: [],
				backgroundColor: 'rgb(106, 90, 205)'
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
			},
		},

		elements: {
			point: {
				// backgroundColor: colorize(),
				// radius: adjustRadiusBasedOnData,
				hoverRadius: 0,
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
		},
	},
}

const generateVisual = () => {
    const jewellers = (reports?.value || []);
    const staffMap = useState('staffMap');
    config.data.labels = jewellers.map((jw: any) => (staffMap.value || {})[jw.jewellerId]?.fullName);
    config.data.datasets = datasets.map(dt => {
        return {
            label: $t(dt.label),
            data: jewellers.map((jw: any) => jw[dt.key]),
            borderColor: dt.color,
            backgroundColor: dt.color,
            pointStyle: 'circle',
            pointRadius: 10,
            pointHoverRadius: 15
        }
    });
    config.options.scales.y.suggestedMax = useMax(jewellers.map((jw: any) => jw.totalCount)).value;
    if(chart) {
        chart.clear();
        chart.destroy();
    }
	chart = new Chart(
		document.getElementById(chartId) as HTMLCanvasElement,
		config
	);
}
onMounted( () => {
    watchEffect(() => {
        if(reports && reports.value) {
            generateVisual();
        }
    })
})
defineExpose({
    generateVisual
})
</script>

<template>
	<v-sheet height="400" min-width="700" border class="position-relative">
		<canvas :id="chartId"></canvas>
        <v-btn style="position: absolute; right: 0; top: 0;" icon="mdi-refresh" variant="text" @click="generateVisual"></v-btn>
	</v-sheet>
</template>

<style scoped>

</style>