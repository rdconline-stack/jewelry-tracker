<script
	setup
	lang="ts"
>
import {useSum} from "@vueuse/math";

const actives = [
	{title: $t('all'), days: -1, count: 0},
	{title: $t('active'), days: 0, count: 0},
	{title: `3${$t('days')}`, days: 3, count: 0},
	{title: `7${$t('days')}`, days: 7, count: 0},
	{title: `15${$t('days')}`, days: 15, count: 0},
	{title: `30${$t('days')}`, days: 30, count: 0},
];
const activeCheck = ref(-1);
const activeToggle = (days: number) => activeCheck.value = days;
const {data: unfinished, refresh: unfinishedRefresh} = await useLazyAsyncData(
	'unfinished',
	() => useReport().manufacturingUnfinished()
);
const {data: currentStages, refresh: stageRefresh} = await useLazyAsyncData(
	'currentStages',
	() => useReport().manufacturingStages()
);
const activeCounts = computed(() => {
	const jewelries = (unfinished.value.deadline || []);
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
	stageRefresh();
}
const radarConfig = computed(() => {
	if (!currentStages.value) {
		return {}
	}
	const labels = <string[]>[...new Set((currentStages?.value || []).map((sp: any) => sp.stage))];
	const datasets = [...new Set((currentStages?.value || []).map(((sp: any) => sp.stageStatus)))]
		.map((stageStatus, index) => {
			return {
				label: $t(<string>stageStatus),
				color: useChart().color(index),
				pointStyle: 'circle',
				pointRadius: 5,
				pointHoverRadius: 10,
				data: labels.map(
					lb => useSum(
						(currentStages?.value || [])
							.filter(item => item.stage == lb && item.stageStatus == stageStatus)
							.map(item => item.count)
					).value
				)
			}
		});
	const config: any = {
		type: 'radar',
		data: {
			labels: labels.map((lb: string) => $t(lb)),
			datasets
		},
		options: {
			responsive: true,
			plugins: {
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
						font: useChart().labelFont
					}
				}
			}
		},
	};
	return config;
});
const deadlineConfig = computed(() => {
	if (!unfinished.value) {
		return {}
	}
	
	let jewelries = (unfinished.value.deadline || [])
		.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
	if (activeCheck.value !== -1) {
		const start = activeCheck.value;
		const end = (actives[actives.findIndex(act => act.days === start) + 1])?.days || -2;
		jewelries = jewelries.filter(
			(jw: any) => {
				const days = useUtil().calculateDuration(new Date(jw.updatedAt), new Date()).days;
				return days >= start && (end == -2 || days < end);
			}
		);
	}
	const datasets =
		[
			{
				color: useChart().color(1),
				pointRadius: 5,
				pointHoverRadius: 10,
				data: jewelries
					.map((jw, index) => {
						return useUtil().calculateDuration(new Date(), new Date(jw.deadline)).days
					}),
				backgroundColor: jewelries
					.map((jw, index) => {
						const days = useUtil().calculateDuration(new Date(), new Date(jw.deadline)).days;
						return days > 0 ? useChart().CHART_COLORS.blue : days === 0 ? useChart().CHART_COLORS.yellow : useChart().CHART_COLORS.red;
					}),
			},
		];
	const config: any = {
		type: 'bar',
		data: {
			labels: jewelries.map(jw => jw.code),
			datasets
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			plugins: {
				title: {
					display: true,
					text: $t('title.jewelryDeadline'),
					font: useChart().titleFont
				},
				legend: {
					display: false,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: useChart().tooltip
			},
			scales: {
				x: {
					display: false
				}
			},
		},
	};
	return config;
});

</script >

<template >
	<slot
		:radar="radarConfig"
		:deadlinebar="deadlineConfig"
		:activeCounts="activeCounts"
		:activeCheck="activeCheck"
		:activeToggle="activeToggle"
		:refresh="refresh"
	/>
</template >

<style scoped>

</style >