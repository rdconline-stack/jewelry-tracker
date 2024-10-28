<script
	setup
	lang="ts"
>

import {Scatter} from "vue-chartjs";

const META = [[
	{color: 'rgb(255, 174, 201)', backgroundColor: 'rgba(255, 174, 201, 0.5)', label: 'Niche players'},
	{color: 'rgb(159, 168, 218)', backgroundColor: 'rgba(159, 168, 218, 0.5)', label: 'Visionaries'},
], [
	{color: 'rgb(255, 245, 157)', backgroundColor: 'rgba(255, 245, 157, 0.5)', label: 'Challengers'},
	{color: 'rgb(165, 214, 167)', backgroundColor: 'rgba(165, 214, 167, 0.5)', label: 'Leaders'},
]];
const DATA_COUNT = 100;
const MIN = 5;
const MAX = 95;

function randomize() {
	const xValues = useChart().randomArrayNumber(MIN, MAX, DATA_COUNT);
	const yValues = useChart().randomArrayNumber(MIN, MAX, DATA_COUNT);
	const values = [];
	for (let i = 0; i < DATA_COUNT; i++) {
		values.push({x: xValues[i], y: yValues[i], co: 'Company ' + (i + 1)});
	}
	return values;
}


function gridColor(context) {
	if (context.tick.value === 50) {
		return useChart().color(1);
	} else if (context.tick.value === 0 || context.tick.value === 100) {
		return useChart().color(1);
	}
	return 'transparent';
}

const data = {
	labels: ['Hi'],
	datasets: [{
		data: randomize(),
		pointRadius: 6,
		backgroundColor: useChart().transparentize('red')
	}]
};

const annotation1 = {
	type: 'box',
	backgroundColor: 'transparent',
	xMax: 50,
	yMin: 50,
	label: {
		content: META[1][0].label,
		position: {
			x: 'start',
			y: 'start'
		}
	}
};
const annotation2 = {
	type: 'box',
	backgroundColor: 'transparent',
	xMin: 50,
	yMin: 50,
	label: {
		content: META[1][1].label,
		position: {
			x: 'end',
			y: 'start'
		}
	}
};
const annotation3 = {
	type: 'box',
	backgroundColor: 'transparent',
	xMax: 50,
	yMax: 50,
	label: {
		content: META[0][0].label,
		position: {
			x: 'start',
			y: 'end'
		}
	}
};
const annotation4 = {
	type: 'box',
	backgroundColor: 'transparent',
	xMin: 50,
	yMax: 50,
	label: {
		content: META[0][1].label,
		position: {
			x: 'end',
			y: 'end'
		}
	}
};

const config = {
	type: 'scatter',
	data,
	options: {
		responsive: true,
		maintainAspectRatio: false,
		interaction: {
			intersect: false,
			mode: 'index',
			
		},
		layout: {},
		elements: {
			boxAnnotation: {
				borderWidth: 0,
				label: {
					drawTime: 'beforeDatasetsDraw',
					display: true,
					
				}
			}
		},
		scales: {
			x: {
				display: true,
				beginAtZero: true,
				max: 100,
				min: 0,
				grid: {
					drawTicks: false,
					color: gridColor
				},
				ticks: {
					display: false
				},
				
			},
			y: {
				display: true,
				beginAtZero: true,
				max: 100,
				min: 0,
				grid: {
					drawTicks: false,
					color: gridColor
				},
				ticks: {
					display: false
				},
			}
		},
		plugins: {
			legend: {
				display: false
			},
			datalabels: {
				display: false
			},
			annotation: {
				common: {
					drawTime: 'beforeDraw'
				},
				annotations: {
					annotation1,
					annotation2,
					annotation3,
					annotation4
				}
			},
			tooltip: {
				mode: 'nearest',
				intersect: true,
				usePointStyle: true,
				footerAlign: 'right',
				footerColor: 'lightGray',
				footerMarginTop: 10,
				callbacks: {
					title: (items) => items[0].raw.co,
					labelColor({raw}) {
						const x = raw.x > 50 ? 1 : 0;
						const y = raw.y > 50 ? 1 : 0;
						return {
							borderColor: META[y][x].color,
							backgroundColor: META[y][x].backgroundColor,
							borderWidth: 3
						};
					},
					label({raw}) {
						const x = raw.x > 50 ? 1 : 0;
						const y = raw.y > 50 ? 1 : 0;
						return META[y][x].label;
					},
					footer(items) {
						const {raw} = items[0];
						return ['X: ' + raw.x.toFixed(2), 'Y: ' + raw.y.toFixed(2)];
					}
				}
			}
		}
	}
};
console.log(data)

</script>

<template>
	<ReportDashboardElement :height="438">
		<template #default>
			<Scatter
				v-if=" config.options && config.data"
				:data="config.data"
				:options="config.options"
			></Scatter>
		</template>
	
	</ReportDashboardElement>
</template>

<style scoped>

</style>