<script
	setup
	lang="ts"
>
import {Bar} from 'vue-chartjs';

const categories = useState<any[]>('entryCategories');
const jewelryCategoryMap = useState<any>('jewelryCategoryMap');
const entryCategoryMap = useState<any>('entryCategoryMap');
const staffMap = useState<any>('staffMap');
const levels = ref([]);
const materials = ref([]);
const grades = ref([])

const filter = ref({
	categoryId: null,
	materialCode: null,
	netLevel: null,
	grade: null
});

const colorDays = (countedDay: number) => {
	if (countedDay > 9) {
		return '#E53935'
	}
	if (countedDay > 7) {
		return '#E57373'
	}
	if (countedDay > 5) {
		return '#FFB74D'
	}
	if (countedDay > 4) {
		return '#FFCC80'
	}
	if (countedDay > 3) {
		return '#FFE0B2'
	}
	if (countedDay > 2) {
		return '#D4E157'
	}
	if (countedDay > 1) {
		return '#A5D6A7'
	}
	if (countedDay > 0) {
		return '#43A047'
	}
	return '#BDBDBD'
};

const {
	data: items,
	status
} = await useLazyAsyncData(
	'report-entry-detail-progress',
	() => useReport().entryInProgress()
);


const footer = (tooltipItems) => {
	let sum = 0;
	tooltipItems.forEach(function (tooltipItem, i) {
		if (i > 0) {
			sum += tooltipItem.parsed.y;
		}
	});
	return `${$t('total')}: ` + sum + ' ' + $t('jw');
};
const chartConfig = computed(() => {
	
	let weightElement: any = {
		label: $t('weight'),
		data: [],
		borderColor: useChart().color(5),
		borderWidth: 2,
		pointStyle: 'rect',
		pointRadius: 5,
		pointHoverRadius: 10,
		capBezierPoints: true,
		borderJoinStyle: 'bevel',
		stepped: false,
		borderCapStyle: 'butt',
		tension: 0.3,
		type: 'line',
		order: 0,
		yAxisID: 'y2'
	}
	const datasets: any[] = [
		weightElement
	];
	
	if (status.value === 'success') {
		if (jewelryCategoryMap.value && items.value.records && items.value.records.length > 0) {
			const jewelryCategoryIds = [...new Set(items.value.records.map(item => item.jewelryCategoryId))];
			materials.value = [...new Set(items.value.records.map(item => item.materialCode))];
			levels.value = [...new Set(items.value.records.map(item => item.netLevel))].sort((a, b) => a - b);
			grades.value = [...new Set(items.value.records.map(item => item.grade))]
				.sort()
				.filter(item => item);
			let filteredItems = items.value.records;
			if (filter.value.materialCode) {
				filteredItems = filteredItems.filter(item => item.materialCode == filter.value.materialCode);
			}
			if (filter.value.netLevel) {
				filteredItems = filteredItems.filter(item => item.netLevel == filter.value.netLevel);
			}
			if (filter.value.grade) {
				filteredItems = filteredItems.filter(item => item.grade == filter.value.grade);
			}
			jewelryCategoryIds.forEach((jewelryCategoryId, index) => {
				datasets.push(
					{
						label: jewelryCategoryMap.value[jewelryCategoryId]?.title,
						data: categories.value.map(c => {
							return filteredItems
								.filter(item => (item.jewelryCategoryId == jewelryCategoryId) && item.entryCategoryId == c.id)
								.length
						}),
						backgroundColor: useChart().color(index),
						borderRadius: 4,
						datalabels: {
							labels: {
								title: null
							}
						},
						pointStyle: 'rectBot',
						order: 1,
						yAxisID: 'y',
						borderSkipped: true,
					},
				);
				weightElement.data = categories.value.map(c => {
					return filteredItems
						.filter(item => item.entryCategoryId == c.id)
						.reduce((acc, next) => acc + next.weightJeweller, 0)
				})
			})
			
		}
	}
	const config: any = {
		type: 'bar',
		data: {
			labels: categories.value ? categories.value.map(cat => cat.title) : [],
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
					display: true,
					backgroundColor: function (context) {
						return context.dataset.borderColor;
					},
					color: 'white',
					font: useChart().scaleFont,
					formatter: function (value) {
						return formatNumber(value, 'compact', 2);
						// eq. return ['line1', 'line2', value]
					},
					padding: 4
					
				},
				legend: {
					display: true,
					labels: {
						usePointStyle: true,
						font: useChart().scaleFont,
						color: 'black'
					}
				},
				tooltip: {
					display: true,
					titleFont: useChart().scaleFont,
					bodyFont: useChart().scaleFont,
					footerFont: useChart().scaleFont,
					usePointStyle: true,
					callbacks: {
						footer: footer,
					}
				}
				// tooltip: {
				// 	enabled: false,
				// 	external: function (context) {
				// 		// Tooltip Element
				// 		let tooltipEl = document.getElementById('chartjs-tooltip');
				//
				//
				// 		// Create element on first render
				// 		if (!tooltipEl) {
				// 			tooltipEl = document.createElement('v-card');
				// 			tooltipEl.id = 'chartjs-tooltip';
				// 			tooltipEl.innerHTML = '<table></table>';
				// 			document.body.appendChild(tooltipEl);
				// 		}
				//
				// 		// Hide if no tooltip
				// 		const tooltipModel = context.tooltip;
				// 		if (tooltipModel.opacity === 0) {
				// 			tooltipEl.style.opacity = String(0);
				// 			return;
				// 		}
				//
				// 		// Set caret Position
				// 		tooltipEl.classList.remove('above', 'below', 'no-transform');
				// 		if (tooltipModel.yAlign) {
				// 			tooltipEl.classList.add(tooltipModel.yAlign);
				// 		} else {
				// 			tooltipEl.classList.add('no-transform');
				// 		}
				// 		tooltipEl.classList.add('bg-blue-lighten-4', 'border-sm', 'rounded-lg')
				//
				// 		function getBody(bodyItem) {
				// 			return bodyItem.lines;
				// 		}
				//
				// 		// Set Text
				// 		if (tooltipModel.body) {
				// 			const titleLines = tooltipModel.title || [];
				// 			const bodyLines = tooltipModel.body.map(getBody);
				// 			const jewelry = sortItems.find(jw => jw.jewelryCode === titleLines[0]);
				// 			const img = `<img src="${useImageUrl(jewelry.avatarUrl, 150, 150)}" />`;
				//
				// 			let innerHtml = '<thead>';
				//
				// 			titleLines.forEach(function (title) {
				// 				innerHtml += '<tr><th>' + title + '</th></tr>';
				// 			});
				// 			innerHtml += '</thead><tbody>';
				//
				// 			bodyLines.forEach(function (body, i) {
				// 				// const colors = tooltipModel.labelColors[i];
				// 				innerHtml += `<tr><td align="center">${jewelry.customerGroup}, ${$t('deadline')} ${body} ${$t('day')}</td></tr>`;
				// 				innerHtml += '<tr><td align="center">' + img + '</td></tr>';
				// 			});
				// 			innerHtml += '</tbody><tfoot>';
				// 			innerHtml += '<tr><td align="center">'
				// 				+ $t('updatedAt')
				// 				+ ': '
				// 				+ useDateFormat(jewelry.updatedAt, 'DD/MM/YY hh:mm').value
				// 				+ '</td></tr>';
				// 			innerHtml += '<tr><td align="center">'
				// 				+ $t('status')
				// 				+ ': '
				// 				+ $t(jewelry.stage)
				// 				+ ', '
				// 				+ $t(jewelry.stageStatus)
				// 				+ '</td></tr>';
				//
				// 			let tableRoot = tooltipEl.querySelector('table');
				// 			tableRoot.innerHTML = innerHtml;
				// 		}
				//
				// 		const position = context.chart.canvas.getBoundingClientRect();
				//
				// 		// Display, position, and set styles for font
				// 		tooltipEl.style.opacity = String(1);
				// 		tooltipEl.style.position = 'absolute';
				// 		const maxLeft = position.width + window.pageXOffset - 250;
				// 		const left = Math.min(position.left + window.pageXOffset + tooltipModel.caretX, maxLeft);
				// 		const top = position.top + window.pageYOffset + 100;
				// 		tooltipEl.style.left = left + 'px';
				// 		tooltipEl.style.top = top + 'px';
				// 		tooltipEl.style.padding = tooltipModel.padding + 'px ' + tooltipModel.padding + 'px';
				// 		tooltipEl.style.pointerEvents = 'none';
				// 	}
				// }
			},
			scales: {
				x: {
					stacked: true,
					maxTicksLimit: 15,
					ticks: {
						font: useChart().scaleFont
					},
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				},
				y: {
					display: true,
					stacked: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().scaleFont
					},
					suggestedMin: 0,
					suggestedMax: 10,
					min: 0,
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				},
				y2: {
					type: 'linear', // only linear but allow scale type registration. This allows extensions to exist solely for log scale for instance
					position: 'right',
					reverse: false,
					title: {
						display: true,
						color: 'black',
						text: $t('weight') + $t('jw'),
						font: useChart().scaleFont
					},
					maxRotation: 25,
					ticks: {
						maxTicksLimit: 15,
						callback: function (value) {
							return formatNumber(value, "compact", 0);
						},
						type: 'linear',
						color: 'black',
						z: 1,
						showLabelBackdrop: true
					},
					grid: {
						drawOnChartArea: true // only want the grid lines for one axis to show up
					}
				}
			},
			
			// onClick: (e) => {
			// 	useUtil().testJson(e);
			// 	const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
			// 	emit('pointClick', jewelry);
			// }
		},
	};
	return config;
});
const chartDurationConfig = computed(() => {
	const datasets: any[] = [
		{
			pointRadius: 5,
			pointHoverRadius: 10,
			data: [],
			backgroundColor: 'indigo'
		},
	];
	let filteredItems: any[] = items.value.records;
	if (status.value === 'success') {
		if (jewelryCategoryMap.value && items.value.records && items.value.records.length > 0) {
			filteredItems = items.value.records
				.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
			if (filter.value.categoryId) {
				filteredItems = filteredItems.filter(item => item.entryCategoryId === filter.value.categoryId);
			}
			datasets[0].data = filteredItems.map(item => {
				const days = useUtil().calculateDuration(new Date(item.createdAt), new Date()).days;
				return days === 0 ? 1 : days;
			});
			datasets[0].backgroundColor = filteredItems.map(item => {
				const days = useUtil().calculateDuration(new Date(item.createdAt), new Date()).days;
				return colorDays(days);
			})
		}
	}
	
	
	const config: any = {
		type: 'bar',
		data: {
			labels: filteredItems.map(item => item.jewelryCode),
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
				legend: {
					display: false,
					labels: {
						usePointStyle: true,
						font: useChart().scaleFont,
						color: 'black'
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
							const jw = filteredItems.find(jw => jw.jewelryCode === titleLines[0]);
							const entryCategoryId = filteredItems.find(jw => jw.entryCategoryId);
							let innerHtml = '<thead>';
							
							titleLines.forEach(function (title) {
								innerHtml += '<tr><th class="text-body-2 text-start text-indigo font-weight-bold">' + title + '</th></tr>';
							});
							innerHtml += '</thead><tbody>';
							
							bodyLines.forEach(function (body, i) {
								innerHtml += `<tr>
												<td align="start" class="text-caption">ប្រភេទបញ្ជី៖ <b>${entryCategoryMap.value[jw.entryCategoryId].title}</b></td>
											</tr>`;
								innerHtml += `<tr>
												<td align="start" class="text-caption">លេខបញ្ជី៖ ${jw.entryNumber}</td>
											</tr>`;
								innerHtml += `<tr>
												<td align="start" class="text-caption">ជាង៖`;
								jw.jewellerIds.forEach(function (title, i) {
									innerHtml += ` <b> ${i > 0 ? ',' : ''} ${staffMap.value[title]?.fullName} </b>`;
								})
								innerHtml += `</td></tr>`;
								
							});
							innerHtml += '</tbody><tfoot>';
							let tableRoot = tooltipEl.querySelector('table');
							tableRoot.innerHTML = innerHtml;
						}
						const position = context.chart.canvas.getBoundingClientRect();
						
						// Display, position, and set styles for font
						tooltipEl.style.opacity = '1';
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
					ticks: {
						display: false,
					},
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				},
				y: {
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('duration'),
						font: useChart().scaleFont
					},
					ticks: {
						callback: function (value) {
							return value + 'D';
						}
					},
					
					min: 0,
					suggestedMin: 0,
					suggestedMax: 10,
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
				},
				// y2: {
				// 	type: 'linear', // only linear but allow scale type registration. This allows extensions to exist solely for log scale for instance
				// 	position: 'right',
				// 	reverse: false,
				// 	title: {
				// 		display: true,
				// 		color: 'black',
				// 		text: $t('weight') + $t('jw'),
				// 		font: useChart().scaleFont
				// 	},
				// 	maxRotation: 25,
				// 	ticks: {
				// 		maxTicksLimit: 15,
				// 		callback: function (value) {
				// 			return formatNumber(value, "compact", 0);
				// 		},
				// 		type: 'linear',
				// 		color: 'black',
				// 		z: 1,
				// 		showLabelBackdrop: true
				// 	},
				// 	grid: {
				// 		drawOnChartArea: true // only want the grid lines for one axis to show up
				// 	}
				// }
			},
			
			// onClick: (e) => {
			// 	useUtil().testJson(e);
			// 	const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
			// 	emit('pointClick', jewelry);
			// }
		},
	};
	return config;
});
</script>

<template>
	<div
		v-if="status === 'pending'"
		class="pt-3 text-center"
	>Loading data!!!
	</div>
	<v-row
		v-if="status === 'success'"
		dense
		no-gutters
	>
		<v-col
			cols="4"
			class="pr-1"
		>
			<ReportDashboardElement :height="360">
				<template #top>
					<v-card-title class="text-body-2 d-flex flex-row ga-2 align-center bg-pink-lighten-5">
						<v-icon icon="mdi-progress-wrench"/>
						<b>{{ $t('jewellerJW') }}</b>
					</v-card-title>
					<v-divider></v-divider>
				</template>
				<template #default>
					<Bar
						v-if="entryCategoryMap && staffMap && chartConfig.options && chartConfig.data"
						:data="chartConfig.data"
						:options="chartConfig.options"
					></Bar>
				</template>
				<template #bottom>
					<v-divider/>
					
					<div
						class="pt-3 d-flex flex-row pa-1 ga-1 align-center justify-start"
					>
						<v-sheet width="200">
							<v-btn-toggle
								border
								divided
								density="compact"
								v-model="filter.materialCode"
							>
								<v-btn
									v-for="materialCode in materials"
									:key="materialCode"
									:text="materialCode"
									:value="materialCode"
								/>
							
							</v-btn-toggle>
						</v-sheet>
						<v-sheet width="140">
							<v-select
								density="compact"
								:label="$t('netLevel')"
								:items="levels || []"
								suffix="%"
								clearable
								hide-details
								v-model="filter.netLevel"
							></v-select>
						</v-sheet>
						<v-spacer></v-spacer>
						<v-sheet width="120">
							<v-select
								density="compact"
								:label="$t('grade')"
								:items="grades || []"
								clearable
								hide-details
								v-model="filter.grade"
							></v-select>
						</v-sheet>
					</div>
				</template>
			</ReportDashboardElement>
		</v-col>
		<v-col
			cols="8"
		
		>
			<ReportDashboardElement :height="373">
				<template #top>
					<v-card-title class="text-body-2 d-flex flex-row ga-2 align-center bg-indigo">
						<v-icon icon="mdi-clock-outline"/>
						<b>{{ $t('duration') + $t('jeweller') }}</b>
					</v-card-title>
					<v-divider></v-divider>
				</template>
				<template #default>
					<Bar
						v-if="chartDurationConfig.options && chartDurationConfig.data"
						:data="chartDurationConfig.data"
						:options="chartDurationConfig.options"
					></Bar>
				</template>
				<template #bottom>
					<div class="text-center my-1 px-1 d-flex flex-row align-center justify-center">
						<v-btn-toggle
							mandatory
							border
							divided
							density="compact"
							color="indigo"
							variant="elevated"
							v-model="filter.categoryId"
						>
							<v-btn :value="null">{{ $t('all') }}</v-btn>
							<v-btn
								v-for="cat in entryCategoryMap"
								variant="text"
								size="small"
								:append-icon="cat.icon"
								:value="cat.id"
							>{{ cat.title }}
							</v-btn>
						</v-btn-toggle>
					
					</div>
				</template>
			</ReportDashboardElement>
		</v-col>
		<v-col
			cols="12"
			class="pt-1"
		>
			<ReportDashboardElementJewellerWorkCurrently :items="items.records"/>
		</v-col>
	</v-row>

</template>

<style scoped>

</style>