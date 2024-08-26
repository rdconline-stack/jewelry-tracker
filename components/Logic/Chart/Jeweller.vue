<script
	setup
	lang="ts"
>
import {formatNumber} from "~/utils";

interface JewellerReport {
	averageLossNet: number;
	index: number;
	jewellerId: number;
	totalCount: number;
	totalCountUnfinished: number;
	totalWeightUnfinished: number;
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

interface Props {
	datasets?: string[] | undefined,
	title?: string,
	filter?: any
}

const props = withDefaults(defineProps<Props>(), {
	datasets: [
		'totalWeightInit',
		'totalWeightUpdate',
		'totalWeightRemaining',
		'totalWeightLoss',
		'totalCount',
	]
});

const datasets = [
	{
		label: 'weightTotal',
		key: 'totalWeightInit',
		color: 'rgb(0,0,255,0.8)',
		yAxisID: 'y'
	},
	{
		label: 'weightUpdate',
		key: 'totalWeightUpdate',
		color: 'rgb(50,140,255,0.8)',
		yAxisID: 'y'
	},
	{
		label: 'weightUnfinished',
		key: 'totalWeightUnfinished',
		color: 'rgb(150,150,150,0.8)',
		yAxisID: 'y'
	},
	{
		label: 'remnant',
		key: 'totalWeightRemaining',
		color: 'rgb(200,150,100,0.8)',
		yAxisID: 'y'
	},
	{
		label: 'loss',
		key: 'totalWeightLoss',
		color: 'rgb(255,50,50,0.8)',
		yAxisID: 'y'
	},
	{
		label: `${$t('quantity')}${$t('jewelry')}${$t('total')}`,
		key: 'totalCount',
		color: 'rgb(155,200,50,0.8)',
		yAxisID: 'yQty'
	},
	{
		label: `${$t('quantity')}${$t('jewelry')}${$t('total')}${$t('IN_PROGRESS')}`,
		key: 'totalCountUnfinished',
		color: 'rgb(255,190,120,0.8)',
		yAxisID: 'yQty'
	},
];
const computedFilter = computed(() => props.filter);
const {data: report, refresh, status} = await useLazyAsyncData<JResponse>(
	'jewellerReports',
	() => useReport().serviceJeweller((computedFilter.value || {}))
);
const chartData = computed(() => {
	let reports: JewellerReport[] = (report?.value?.records || []);
	// FILTER BEFORE USAGE IF NEEDED
	const staffMap = useState<any>('staffMap');
	const labels = reports.map((jw: any) => (staffMap.value || {})[jw.jewellerId]?.fullName || 'unknown');
	const chartDatasets = datasets.filter(dt => props.datasets.includes(dt.key)).map(dt => {
		return {
			label: $t(dt.label),
			data: reports.map((jw: any) => jw[dt.key]),
			borderColor: dt.color,
			backgroundColor: dt.color,
			pointStyle: 'circle',
			pointRadius: 5,
			pointHoverRadius: 10,
			yAxisID: dt.yAxisID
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
	interaction: {
		intersect: false,
		mode: 'index',
	},
	plugins: {
		title: {
			display: true,
			text: props.title ? props.title : `${$t('entry')} ${$t('jeweller')}`,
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
			display: (datasets.filter(dt => props.datasets.includes(dt.key) && dt.yAxisID == 'y')).length > 0,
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
					return formatNumber(value, 'compact');
				}
			},
		},
		yQty: {
			position: 'right',
			grid: {
				display: false
			},
			min: 0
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
watchEffect(() => {
	if (props.filter) {
		refresh();
	}
});
</script >

<template >
	<slot
		:data="chartData"
		:options="options"
		:refresh="refresh"
		:loading="status == 'pending'"
	/>
</template >

<style scoped>

</style >