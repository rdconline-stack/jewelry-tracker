<script setup lang="ts">
import Chart from "chart.js/auto";
import {useMax} from "@vueuse/math";
const reports = inject<any[]>('reportJewellers');
let chart = null;
const config: any = {
	type: 'line',
	data: {},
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
const datasets = [
    {
        label: 'weightTotal',
        key: 'totalWeightInit',
        color: 'blue',
    },
    {
        label: 'weightUpdate',
        key: 'totalWeightUpdate',
        color: 'lightblue',
    },
    {
        label: 'remnant',
        key: 'totalWeightRemaining',
        color: 'grey',
    },
    {
        label: 'loss',
        key: 'totalWeightLoss',
        color: 'red',
    },
]
const generateVisual = () => {
    const jewellers = (reports?.value || []);
    const staffMap = useState('staffMap');
    config.data.labels = jewellers.map((jw: any) => (staffMap.value || {})[jw.jewellerId]?.fullName);
    config.data.datasets = datasets.map(dt => {
        return {
            label: $t(dt.label),
            data: jewellers.map((jw: any) => jw[dt.key]),
            borderColor: dt.color,
            backgroundColor: dt.color
        }
    });
    config.options.scales.y.suggestedMax = useMax(jewellers.map((jw: any) => jw.totalWeightInit)).value;
    if(chart) {
        chart.clear();
        chart.destroy();
    }
	chart = new Chart(
		document.getElementById('staffChart') as HTMLCanvasElement,
		config
	)
}
defineExpose({
    generateVisual
})
setTimeout(() => {
    generateVisual();
}, 1000);
</script>

<template>
	<v-sheet height="400" min-width="780" class="position-relative">
		<canvas id="staffChart"></canvas>
        <v-btn style="position: absolute; right: 0; top: 0;" icon="mdi-refresh" variant="text" @click="generateVisual"></v-btn>
	</v-sheet>
</template>

<style scoped>

</style>