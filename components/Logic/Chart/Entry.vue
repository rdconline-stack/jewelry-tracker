<script
	setup
	lang="ts"
>
import {useSum} from "@vueuse/math";
import {CHART_COLORS, transparentize} from "~/utils/chart";
import {formatNumber} from "~/utils";

const props = defineProps<{
	isClosed?: Boolean,
	filter?: any
}>();

interface EntryReport {
	sortOrder: number;
	categoryId: number;
	isClosed: boolean;
	entryCount: number;
	weightInit: number;
	jewelryCount: number;
	unfinishedJewelryCount: number;
	weightUpdate: number;
	weightRemaining: number;
	weightLoss: number;
}

const {data: entryReports, refresh, status} = await useLazyAsyncData<EntryReport[]>(
	'entryReports',
	() => useReport().serviceEntry(props.filter)
);
const categories = await useEntryCategory().list();
const categoryMap = await useEntryCategory().map();
const chartData = computed(() => {
	let reports: EntryReport[] = (entryReports?.value || []);
	if (props.isClosed === true) {
		reports = reports.filter(rp => rp.isClosed);
	} else if (props.isClosed === false) {
		reports = reports.filter(rp => !rp.isClosed);
	}
	const labels = categories.value.map((c: any) => c.id);
	
	const weightInitSet = {
		label: $t('weightInit'),
		data: labels.map(
			lb => useSum(reports
				.filter(item => item.categoryId == lb)
				.map(item => item.weightInit)
			).value),
		// backgroundColor: computedLabels.value.map(() => ('#'+(Math.random()*0xFFFFFF<<0).toString(16)+'75'))
		backgroundColor: transparentize(CHART_COLORS.red, 0.9),
		borderColor: CHART_COLORS.red,
		borderWidth: 2,
		borderRadius: 10,
		yAxisID: 'y1',
		borderSkipped: false,
	};
	const weightUpdateSet = {
		label: $t('weightUpdate'),
		data: labels.map(
			lb => useSum(reports
				.filter(item => item.categoryId == lb)
				.map(item => item.weightUpdate)
			).value),
		// backgroundColor: computedLabels.value.map(() => ('#'+(Math.random()*0xFFFFFF<<0).toString(16)+'75'))
		backgroundColor: transparentize(CHART_COLORS.blue, 0.9),
		borderColor: CHART_COLORS.red,
		borderWidth: 2,
		borderRadius: 10,
		yAxisID: 'y1',
		borderSkipped: false,
	};
	const totalEntry = {
		type: 'line',
		label: `${$t('quantity')}${$t('entry')}${$t('total')}`,
		data: labels.map(lb => useSum(
			reports
				.filter(item => item.categoryId == lb)
				.map(item => item.entryCount)
		).value),
		backgroundColor: CHART_COLORS.grey,
		borderColor: CHART_COLORS.grey,
		pointStyle: 'circle',
		pointRadius: 5,
		pointHoverRadius: 10,
		yAxisID: 'yQty',
	};
	const totalQuantity = {
		type: 'line',
		label: `${$t('quantity')}${$t('jewelry')}${$t('total')}`,
		data: labels.map(lb => useSum(reports.filter(item => item.categoryId == lb).map(item => item.jewelryCount)).value),
		backgroundColor: CHART_COLORS.orange,
		borderColor: CHART_COLORS.orange,
		pointStyle: 'circle',
		pointRadius: 5,
		pointHoverRadius: 10,
		yAxisID: 'yQty',
	};
	const totalQuantityFinished = {
		type: 'line',
		label: `${$t('quantity')}${$t('progress')}`,
		data: labels.map(lb => useSum(reports.filter(item => item.categoryId == lb).map(item => item.unfinishedJewelryCount)).value),
		backgroundColor: CHART_COLORS.green,
		borderColor: CHART_COLORS.green,
		pointStyle: 'circle',
		pointRadius: 5,
		pointHoverRadius: 10,
		yAxisID: 'yQty',
	};
	const datasets = [
		weightInitSet,
		weightUpdateSet,
		totalEntry,
		totalQuantity,
		totalQuantityFinished
	];
	return {
		labels: labels.map(lb => categoryMap.value[lb]?.title),
		datasets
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
			text: $t('title.entryByCategory'),
			font: useChart().titleFont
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
	scales: {
		yQty: {
			position: 'right',
			display: false,
		},
		y1: {
			ticks: {
				font: useChart().titleFont,
				callback: function (value, index, ticks) {
					return formatNumber(value, 'compact');
				}
			},
		},
		x: {
			ticks: {
				font: useChart().labelFont
			}
		}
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