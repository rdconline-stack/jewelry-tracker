<script
	setup
	lang="ts"
>

interface JewellerReport {
	averageLossNet: number;
	index: number;
	jewellerId: number;
	totalCount: number;
	totalWeightAdded: number;
	totalWeightInit: number;
	totalWeightLoss: number;
	totalWeightRemaining: number;
	totalWeightUpdate: number;
}

interface JResponse {
	records: JewellerReport[];
	pagination: any;
	summary: any;
}

const datasets = [
	{
		label: 'weightTotal',
		key: 'totalWeightInit',
		color: 'rgb(0,0,255,0.5)',
	},
	{
		label: 'weightUpdate',
		key: 'totalWeightUpdate',
		color: 'rgb(50,140,255,0.5)',
	},
	{
		label: 'remnant',
		key: 'totalWeightRemaining',
		color: 'rgb(200,150,100,0.5)',
	},
	{
		label: 'loss',
		key: 'totalWeightLoss',
		color: 'rgb(255,50,50,0.5)',
	},
];
const {data: report, refresh} = await useLazyAsyncData<JResponse>(
	'jewellerReports',
	() => useReport().serviceJeweller()
);
const chartData = computed(() => {
	let reports: JewellerReport[] = (report?.value?.records || []);
	// FILTER BEFORE USAGE IF NEEDED
	const staffMap = useState<any>('staffMap');
	const labels = reports.map((jw: any) => (staffMap.value || {})[jw.jewellerId]?.fullName || 'unknown');
	const chartDatasets = datasets.map(dt => {
		return {
			label: $t(dt.label),
			data: reports.map((jw: any) => jw[dt.key]),
			borderColor: dt.color,
			backgroundColor: dt.color,
			pointStyle: 'circle',
			pointRadius: 5,
			pointHoverRadius: 10
		}
	});
	return {
		labels,
		datasets: chartDatasets
	}
});
const options = {
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		title: {
			display: true,
			text: $t('byStaff'),
			font: useChart().titleFont,
			color: 'indigo',
			padding: {
				top: 15,
				bottom: 15
			}
		},
		legend: {
			title: {
				font: useChart().titleFont
			},
			labels: {
				// This more specific font property overrides the global property
				font: useChart().labelFont
			},
		},
		tooltip: useChart().tooltip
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
			ticks: {
				font: useChart().titleFont,
				callback: function (value, index, ticks) {
					return '$' + value;
				}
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
			ticks: {
				font: useChart().labelFont
			}
		},
	}
};

</script >

<template >
	<slot
		:data="chartData"
		:options="options"
		:refresh="refresh"
	/>
</template >

<style scoped>

</style >