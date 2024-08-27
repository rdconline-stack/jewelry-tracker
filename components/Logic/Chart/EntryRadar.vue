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
		backgroundColor: transparentize(CHART_COLORS.blue, 0.9),
		borderColor: CHART_COLORS.blue,
		borderWidth: 2,
		borderRadius: 10,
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
		backgroundColor: transparentize(CHART_COLORS.green, 0.9),
		borderColor: CHART_COLORS.green,
		borderWidth: 2,
		borderRadius: 10,
		borderSkipped: false,
	};
	const weightRemainingSet = {
		label: $t('remnant'),
		data: labels.map(
			lb => useSum(reports
				.filter(item => item.categoryId == lb)
				.map(item => item.weightRemaining)
			).value),
		// backgroundColor: computedLabels.value.map(() => ('#'+(Math.random()*0xFFFFFF<<0).toString(16)+'75'))
		backgroundColor: transparentize(CHART_COLORS.orange, 0.9),
		borderColor: CHART_COLORS.orange,
		borderWidth: 2,
		borderRadius: 10,
		borderSkipped: false,
	};
	const weightLossSet = {
		label: $t('weightLoss'),
		data: labels.map(
			lb => useSum(reports
				.filter(item => item.categoryId == lb)
				.map(item => item.weightLoss)
			).value),
		// backgroundColor: computedLabels.value.map(() => ('#'+(Math.random()*0xFFFFFF<<0).toString(16)+'75'))
		backgroundColor: transparentize(CHART_COLORS.red, 0.9),
		borderColor: CHART_COLORS.red,
		borderWidth: 2,
		borderRadius: 10,
		borderSkipped: false,
	};
	const datasets = [
		weightInitSet,
		weightUpdateSet,
		weightRemainingSet,
		weightLossSet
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
		r: {
			ticks: {
				font: useChart().labelFont,
				callback: function (value, index, ticks) {
					return formatNumber(value, 'compact');
				},
			},
			pointLabels: {
				font: useChart().labelFont
			},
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