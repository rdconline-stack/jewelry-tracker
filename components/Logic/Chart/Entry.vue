<script
	setup
	lang="ts"
>
import {useSum} from "@vueuse/math";
import {CHART_COLORS, transparentize} from "~/utils/chart";

const props = defineProps<{
	isClosed?: Boolean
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

const {data: entryReports, refresh} = await useLazyAsyncData<EntryReport[]>(
	'entryReports',
	() => useReport().serviceEntry()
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
		backgroundColor: transparentize(CHART_COLORS.red, 0.7),
		borderColor: CHART_COLORS.red,
		borderWidth: 2,
		borderRadius: Number.MAX_VALUE,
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
		backgroundColor: transparentize(CHART_COLORS.blue, 0.7),
		borderColor: CHART_COLORS.red,
		borderWidth: 2,
		borderRadius: Number.MAX_VALUE,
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
	plugins: {
		title: {
			display: true,
			text: $t('title.activeEntry')
		}
	},
	scales: {
		yQty: {
			position: 'right',
			display: false
		}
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