<script setup lang="ts">
import {useSum} from "@vueuse/math";

const {data: unfinished, refresh} = await useLazyAsyncData(
    'unfinished',
    () => useReport().manufacturingUnfinished()
);
const {data: currentStages, refresh: stageRefresh} = await useLazyAsyncData(
    'currentStages',
    () => useReport().manufacturingStages()
);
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
                    text: $t('title.jewelryRadar')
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

    const jewelries = (unfinished.value.deadline || [])
        .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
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
                    return days > 0? useChart().CHART_COLORS.blue : days === 0 ? useChart().CHART_COLORS.yellow : useChart().CHART_COLORS.red;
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
            plugins: {
                title: {
                    display: true,
                    text: $t('title.jewelryDeadline')
                },
                legend: {
                    display: false
                },
            },
            scales: {
                x: {
                    display: false
                }
            }
        },
    };
    return config;
});

</script>

<template>
    <slot :radar="radarConfig" :deadlinebar="deadlineConfig"/>
</template>

<style scoped>

</style>