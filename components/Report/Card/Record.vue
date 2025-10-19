<script
	setup
	lang="ts"
>
import {Bar} from "vue-chartjs";
import {useDate} from "vuetify";

interface ListData {
	finishedAt: Date;
	customerId: number;
	categoryId: number;
	jewelryId: number;
	groupName: string;
	code: string;
	weight: number;
	materialCode: string;
	netLevel: number;
	dayIndex: number;

}

const prop = withDefaults(defineProps<{
	variant: 'all' | string;
	startDate: string;
	endDate: string;
}>(), {
	variant: 'all'
})


const {getDate} = useDate()

const listDataArray: ListData[] = Array.from({length: 1200}, (_, i) => {
	const day = Math.floor(Math.random() * 31) + 1;
	const finishedAt = new Date(`2025-10-${String(day).padStart(2, '0')}`)
	const weight = parseFloat((Math.random() * (3000 - 50) + 50).toFixed(2));
	return {
		index: i + 1,
		finishedAt,
		customerId: 10 + i,
		categoryId: (i % 3) + 1,
		jewelryId: 5000 + i + 1,
		code: `JWL-${String(i + 1).padStart(3, '0')}`,
		weight, // weight between 5 and 15
		materialCode: ['K', 'KW', 'S'][i % 3],
		groupName: ['Somnang', 'CEO', 'HEATY'][i % 3],
		netLevel: Math.floor(Math.random() * 100) + 1, // netLevel between 1 and 100
		dayIndex: getDate(finishedAt),
	}
});

const newArrayData = computed<any>(() => {
	if (listDataArray.length === 0) return [];
	let completedArray = [];
	const days: any[] = [...new Set(listDataArray.map(item => item.dayIndex))].sort((a, b) => a - b);
	days.forEach((day, i) => {
		const filterByDay = Array.from(listDataArray).filter(item => item.dayIndex === day);
		completedArray.push({
			index: i + 1,
			count: filterByDay.length,
			weight: sumKeys(filterByDay, ['weight']),
		});
	})
	return {
		days: days,
		value: completedArray
	};

})
const responseData = ref(null);
const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	responseData.value = await useReport().manufacturingDailyTrackingCount({
		startDate: defaultDateFormat(prop.startDate),
		endDate: defaultDateFormat(prop.endDate),
	});
	loading.value = false;
}

const config: any = {
	type: 'bar',
	data: {
		labels: newArrayData.value.days,
		datasets: [
			{
				label: $t('quantity'),
				data: newArrayData.value.value.map(n => n.count),
				borderColor: 'indigo',
				order: 1,
				yAxisID: 'y'
			},
			{
				label: $t('weight'),
				data: newArrayData.value.value.map(n => n.weight),
				borderColor: 'green',
				type: 'line',
				order: 0,
				yAxisID: 'y1'
			},
		]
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
				backgroundColor: function (context: any) {
					return context.dataset.borderColor;
				},
				color: 'white',
				font: useChart().label,
				formatter: Math.round,
				padding: 4
			},
			legend: {
				display: true,
				labels: {
					font: useChart().labelFont
				}
			},
			tooltip: {
				display: false,
				bodyFont: useChart().scaleFont,
			}

		},

		elements: {
			line: {
				fill: false,
				tension: 0.4
			}
		},

		scales: {
			x: {
				display: true,
				title: {
					display: true,
					color: '#5D4037',
					font: useChart().labelFont
				},
			},
			y: {
				display: false,
				title: {
					display: true,
					color: '#004D40',
					text: $t('weight') + $t('jw'),
					font: useChart().labelFont
				},
				min: 0
			},
			y1: {
				display: true,
				title: {
					display: true,
					color: '#004D40',
					text: $t('weight') + $t('jw'),
					font: useChart().labelFont
				},
				ticks: {
					callback: value => formatNum(value, 'compact')
				},
				min: 0
			}
		},

		onClick: (event, elements, chart) => {
			if (elements.length > 0) {
				const {index, datasetIndex} = elements[0];
				const label = chart.data.labels[index];
				const value = chart.data.datasets[datasetIndex].data[index];

				console.log('Clicked index:', index);
				console.log('Label:', label);
				console.log('Value:', value);

				// You can trigger custom logic here, like:
				// navigateTo(`/details/${index}`);
			}
		}
	},
};
watch(() => prop.startDate, () => {
	fetchData();
}, {
	deep: true,
	immediate: true,
})
</script>

<template>
	<v-card
		class="w-100"
		elevation="2"
		min-height="200"
	>
		<UtilLoading v-if="loading"/>
		<div v-else>
			<ReportDashboardElement :height="360">
				<Bar
					:data="config.data"
					:options="config.options"
				></Bar>
			</ReportDashboardElement>
			<!--			<v-data-table-virtual :items="listDataArray">-->
			<!--			</v-data-table-virtual>-->
		</div>
	</v-card>
</template>

<style scoped>

</style>