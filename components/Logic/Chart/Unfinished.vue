<script
	setup
	lang="ts"
>
import {useSum} from "@vueuse/math";
import {useDateFormat} from "@vueuse/core";

const emit = defineEmits(['pointClick']);
const actives = [
	{title: $t('all'), days: -1, count: 0, color: 'indigo'},
	{title: $t('inactive') + $t('day') + $t('all'), days: 0, count: 0, color: 'red-lighten-2'},
	{title: $t('inactive') + '3' + $t('day'), days: 3, count: 0, color: 'red-lighten-2'},
	{title: $t('inactive') + '7' + $t('day'), days: 7, count: 0, color: 'red-lighten-2'},
	{title: $t('inactive') + '15' + $t('day'), days: 15, count: 0, color: 'red-lighten-2'},
	{title: $t('inactive') + '30' + $t('day'), days: 30, count: 0, color: 'red-lighten-2'},
];

interface Filter {
	activeCheck: number;
	customerGroup: string | null;
	materialCode: string | null;
	netLevel: number | null;
	categoryId: number | null;
	customerId: number | null;
}

const showLabel = ref(true)

const filter = shallowRef<Filter>({
	activeCheck: -1,
	customerGroup: null,
	materialCode: null,
	netLevel: null,
	categoryId: null,
	customerId: null
});
const updateFilter = (newFilter: Partial<Filter>) => {
	filter.value = {
		...filter.value,
		...newFilter
	}
}
const {data: unfinished, refresh: unfinishedRefresh, status} = await useLazyAsyncData(
	'unfinished',
	() => useReport().manufacturingUnfinished()
);

const statusColor = ref(['#00796B', '#3F51B5', '#B0BEC5', '#BF360C'])

const filterJewelries = computed(() => {
	let jewelries = (unfinished.value?.deadline || [])
		.sort((a: any, b: any) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
	if (filter.value.activeCheck !== -1) {
		const start = filter.value.activeCheck;
		const end = (actives[actives.findIndex(act => act.days === start) + 1])?.days || -2;
		jewelries = jewelries.filter(
			(jw: any) => {
				const days = useUtil().calculateDuration(new Date(jw.updatedAt), new Date()).days;
				return days >= start && (end == -2 || days < end);
			}
		);
	}
	if (filter.value.customerGroup) {
		jewelries = jewelries.filter(
			(jw: any) => jw.customerGroup === filter.value.customerGroup
		);
	}
	if (filter.value.materialCode) {
		jewelries = jewelries.filter(
			(jw: any) => jw.materialCode == filter.value.materialCode
		);
	}
	if (filter.value.netLevel) {
		jewelries = jewelries.filter(
			(jw: any) => jw.netLevel == filter.value.netLevel
		);
	}
	if (filter.value.categoryId) {
		jewelries = jewelries.filter(
			(jw: any) => jw.categoryId == filter.value.categoryId
		);
	}
	return jewelries;
});
const currentStages = computed(() => {
	return filterJewelries.value.map(jw => {
		return {
			count: 1,
			stage: jw.stage,
			stageStatus: jw.stageStatus,
			stageOrder: jw.stageOrder
		}
	}).sort((a, b) => a.stageOrder - b.stageOrder);
});
const stageLabels = computed(() => {
	return <string[]>[...new Set(
		(currentStages?.value || [])
			.map((sp: any) => sp.stage || $t('unknown'))
	)];
});
const stageStatuses = computed(() => {
	return [
		...new Set(
			(currentStages?.value || [])
				.map(((sp: any) => sp.stageStatus || $t('unknown')))
		)
	];
});
const customerGroups = computed(() => {
	return [
		...new Set(
			(unfinished.value?.deadline || [])
				.map((jw: any) => jw.customerGroup)
		)
	].map(g => {
		const count = (unfinished.value?.deadline || []).filter(jw => jw.customerGroup === g).length;
		return {
			group: g,
			count,
			title: `${g} (${count})`
		}
	});
});
const customers = computed(() => {
	return [
		...new Set(
			(filterJewelries.value)
				.map((jw: any) => jw.customerId)
		)
	].map(cId => {
		const count = (filterJewelries.value).filter(jw => jw.customerId === cId).length;
		return {
			customerId: cId,
			count
		}
	});
});
const materials = computed(() => {
	return [
		...new Set(
			(unfinished.value?.deadline || [])
				.map((jw: any) => jw.materialCode)
		)
	].sort((a, b) => a.localeCompare(b))
		.map(mt => {
			const count = (unfinished.value?.deadline || []).filter(jw => jw.materialCode == mt).length;
			return {
				title: `${mt} (${count})`,
				count,
				materialCode: mt
			}
		});
});
const categories = computed(() => {
	return [
		...new Set(
			(unfinished.value?.deadline || [])
				.map((jw: any) => {
					if (jw.categoryId == null) {
					}
					return jw.categoryId;
				})
		)
	].map(c => {
		const count = (unfinished.value?.deadline || []).filter(jw => jw.categoryId == c).length;
		return {
			count,
			categoryId: c
		}
	});
});

const activeCounts = computed(() => {
	const jewelries = (unfinished.value?.deadline || []);
	return actives.map(act => {
		if (act.days === -1) {
			act.count = jewelries.length;
		} else {
			const start = act.days;
			const end = (actives[actives.findIndex(act => act.days === start) + 1])?.days || -2;
			act.count = jewelries.filter(
				(jw: any) => {
					const days = useUtil().calculateDuration(new Date(jw.updatedAt), new Date()).days;
					return days >= start && (end === -2 || days < end);
				}
			).length;
		}
		return act;
	})
});
const refresh = () => {
	unfinishedRefresh();
	// stageRefresh();
}
const polarAreaConfig = computed(() => {
	if (!currentStages.value) {
		return {}
	}
	let DATA_COUNT = 4;
	let labels = [];
	for (let i = 0; i < DATA_COUNT; ++i) {
		labels.push('' + i);
	}
	
	
	const datasets = []
	labels.forEach((l, index) => {
		datasets.push({
			label: 'Label' + l,
			backgroundColor: useChart().color(index),
			data: useChart().randomArrayNumber(1, 58, labels.length).sort((a, b) => b - a),
		})
	})
	const config: any = {
		type: 'polarArea',
		data: {
			labels: labels,
			datasets
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
			},
			plugins: {
				datalabels: {
					anchor: 'end',
					backgroundColor: function (context) {
						return context.dataset.backgroundColor;
					},
					borderColor: 'white',
					borderRadius: 25,
					borderWidth: 2,
					color: 'white',
					font: {
						size: 12,
						weight: 'bold'
					},
					formatter: Math.round,
					padding: 6
				},
				title: {
					display: true,
					text: $t('title.jewelryRadar'),
					font: useChart().titleFont
				},
				legend: {
					labels: {
						// This more specific font property overrides the global property
						font: useChart().labelFont
					},
					
				},
				tooltip: useChart().tooltip
			},
			scales: {
				r: {
					pointLabels: {
						display: true,
						centerPointLabels: true,
						font: useChart().labelFont,
					},
					suggestedMin: 0,
				},
			},
			elements: {
				point: {
					hoverRadius: 7,
					radius: 5
				}
			},
		},
	};
	return config;
});
const radarConfig = computed(() => {
	if (!currentStages.value) {
		return {}
	}
	const labels = stageLabels.value;
	console.log('labels', labels)
	const datasets = stageStatuses.value
		.map((stageStatus, index) => {
			return {
				label: $t(<string>stageStatus.toLowerCase()),
				backgroundColor: useChart().transparentize((statusColor.value[index]), 0.8),
				borderColor: statusColor.value[index],
				borderWidth: 1,
				pointStyle: 'circle',
				pointRadius: 2,
				pointHoverRadius: 5,
				data: labels.map(
					lb => useSum(
						(currentStages?.value || [])
							.filter(item => item.stage == lb && item.stageStatus == stageStatus)
							.map(item => item.count)
					).value
				)
			}
		});
	console.log('datasets', datasets)
	const config: any = {
		type: 'polarArea',
		data: {
			labels: labels.map((lb: string) => $t(lb)),
			datasets
		},
		options: {
			
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
			},
			plugins: {
				datalabels: {
					anchor: 'end',
					display: showLabel.value,
					backgroundColor: function (context) {
						return context.dataset.borderColor;
					},
					borderRadius: 10,
					color: 'white',
					font: useChart().scaleFont,
					formatter: Math.round,
					padding: 4
				},
				title: {
					display: true,
					text: $t('title.jewelryRadar'),
					font: useChart().titleFont
				},
				legend: {
					labels: {
						// This more specific font property overrides the global property
						font: useChart().labelFont
					},
					
				},
				tooltip: useChart().tooltip
			},
			scales: {
				r: {
					pointLabels: {
						font: {...useChart().scaleFont, weight: 'bold'},
						color: 'indigo'
					},
				}
			},
			elements: {
				point: {
					hoverRadius: 7,
					radius: 5
				}
			},
		},
	};
	return config;
});
const deadlineConfig = computed(() => {
	if (!unfinished.value) {
		return {}
	}
	
	const datasets =
		[
			{
				color: useChart().color(1),
				pointRadius: 5,
				pointHoverRadius: 10,
				data: filterJewelries.value
					.map((jw, index) => {
						const days = useUtil().calculateDuration(new Date(), new Date(jw.deadline)).days;
						return days === 0 ? 1 : days;
					}),
				backgroundColor: filterJewelries.value
					.map((jw, index) => {
						const days = useUtil().calculateDuration(new Date(), new Date(jw.deadline)).days;
						return days > 0 ? useChart().CHART_COLORS.blue : days === 0 ? useChart().CHART_COLORS.yellow : useChart().CHART_COLORS.red;
					}),
			},
		];
	const config: any = {
		type: 'bar',
		data: {
			labels: filterJewelries.value.map(jw => jw.code),
			datasets
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
			},
			plugins: {
				datalabels: {
					display: false,
					
				},
				title: {
					display: true,
					text: `${$t('title.jewelryDeadline')} ( ${filterJewelries.value.length} )`,
					font: useChart().titleFont
				},
				legend: {
					display: false,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					enabled: false,
					external: function (context) {
						// Tooltip Element
						let tooltipEl = document.getElementById('chartjs-tooltip');
						
						
						// Create element on first render
						if (!tooltipEl) {
							tooltipEl = document.createElement('v-card');
							tooltipEl.id = 'chartjs-tooltip';
							tooltipEl.innerHTML = '<table></table>';
							document.body.appendChild(tooltipEl);
						}
						
						// Hide if no tooltip
						const tooltipModel = context.tooltip;
						if (tooltipModel.opacity === 0) {
							tooltipEl.style.opacity = String(0);
							return;
						}
						
						// Set caret Position
						tooltipEl.classList.remove('above', 'below', 'no-transform');
						if (tooltipModel.yAlign) {
							tooltipEl.classList.add(tooltipModel.yAlign);
						} else {
							tooltipEl.classList.add('no-transform');
						}
						tooltipEl.classList.add('bg-blue-lighten-4', 'border-sm', 'rounded-lg')
						
						function getBody(bodyItem) {
							return bodyItem.lines;
						}
						
						// Set Text
						if (tooltipModel.body) {
							const titleLines = tooltipModel.title || [];
							const bodyLines = tooltipModel.body.map(getBody);
							const jewelry = filterJewelries.value.find(jw => jw.code === titleLines[0]);
							const img = `<img src="${useImageUrl(jewelry.avatarUrl, 150, 150)}" />`;
							
							let innerHtml = '<thead>';
							
							titleLines.forEach(function (title) {
								innerHtml += '<tr><th>' + title + '</th></tr>';
							});
							innerHtml += '</thead><tbody>';
							
							bodyLines.forEach(function (body, i) {
								// const colors = tooltipModel.labelColors[i];
								innerHtml += `<tr><td align="center">${jewelry.customerGroup}, ${$t('deadline')} ${body} ${$t('day')}</td></tr>`;
								innerHtml += '<tr><td align="center">' + img + '</td></tr>';
							});
							innerHtml += '</tbody><tfoot>';
							innerHtml += '<tr><td align="center">'
								+ $t('updatedAt')
								+ ': '
								+ useDateFormat(jewelry.updatedAt, 'DD/MM/YY hh:mm').value
								+ '</td></tr>';
							innerHtml += '<tr><td align="center">'
								+ $t('status')
								+ ': '
								+ $t(jewelry.stage)
								+ ', '
								+ $t(jewelry.stageStatus)
								+ '</td></tr>';
							
							let tableRoot = tooltipEl.querySelector('table');
							tableRoot.innerHTML = innerHtml;
						}
						
						const position = context.chart.canvas.getBoundingClientRect();
						
						// Display, position, and set styles for font
						tooltipEl.style.opacity = String(1);
						tooltipEl.style.position = 'absolute';
						const maxLeft = position.width + window.pageXOffset - 250;
						const left = Math.min(position.left + window.pageXOffset + tooltipModel.caretX, maxLeft);
						const top = position.top + window.pageYOffset + 100;
						tooltipEl.style.left = left + 'px';
						tooltipEl.style.top = top + 'px';
						tooltipEl.style.padding = tooltipModel.padding + 'px ' + tooltipModel.padding + 'px';
						tooltipEl.style.pointerEvents = 'none';
					}
				}
			},
			scales: {
				x: {
					display: false
				},
				y: {
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('deadline'),
						font: useChart().labelFont
					},
				}
			},
			onClick: (e) => {
				const jewelry = filterJewelries.value.find(jw => jw.code === e.chart.tooltip.title[0]);
				emit('pointClick', jewelry);
			}
		},
	};
	return config;
});

</script>

<template>
	<slot
		:showLabel="showLabel"
		:polarArea="polarAreaConfig"
		:radar="radarConfig"
		:deadlinebar="deadlineConfig"
		:activeCounts="activeCounts"
		:customerGroups="customerGroups"
		:filter="filter"
		:updateFilter="updateFilter"
		:materials="materials"
		:categories="categories"
		:customers="customers"
		:refresh="refresh"
		:loading="status == 'pending'"
	/>
</template>

<style scoped>

</style>