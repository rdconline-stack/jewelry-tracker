<script setup lang="ts">
// {
//     label: 'Dataset 1',
//         data: Utils.numbers(NUMBER_CFG),
//     borderColor: Utils.CHART_COLORS.red,
//     backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
// },
import type {EntryReport} from "~/types/type";

const chartId = `entryPolar${new Date().getTime()}`;
import {useSum} from "@vueuse/math";

import Chart from "chart.js/auto";

const entryReports = inject<EntryReport[]>('entryReports');
const computedLabels = computed(() => {
    return <string[]>[...new Set((entryReports?.value || []).map(sp => sp.categoryId))];
});
const computedDatasets = computed(() => {
    return [
        {
            label: $t('weightInit'),
            data: computedLabels.value.map(lb => useSum((entryReports?.value || []).filter(item => item.categoryId == lb && !item.isClosed).map(item => item.weightInit)).value),
            // backgroundColor: computedLabels.value.map(() => ('#'+(Math.random()*0xFFFFFF<<0).toString(16)+'75'))
            backgroundColor: `#${(Math.random() * 0xFFFFFF << 0).toString(16)}`
        },
        // {
        //     label: $t('weightUpdate'),
        //     data: computedLabels.value.map(lb => useSum((entryReports?.value || []).filter(item => item.categoryId == lb && !item.isClosed).map(item => item.weightUpdate)).value),
        //     backgroundColor: `#${(Math.random() * 0xFFFFFF << 0).toString(16)}`
        // },
        {
            type: 'line',
            label: $t('quantity'),
            data: computedLabels.value.map(lb => useSum((entryReports?.value || []).filter(item => item.categoryId == lb && !item.isClosed).map(item => item.unfinishedJewelryCount)).value),
            backgroundColor: `#${(Math.random() * 0xFFFFFF << 0).toString(16)}`,
            pointStyle: 'circle',
            pointRadius: 5,
            pointHoverRadius: 10,
            yAxisID: 'yQty'
        },
    ];
})
const config: any = {
    type: 'bar',
    data: {
        labels: [],
        datasets: []
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: $t('title.activeEntryPolar')
            }
        },
    },
};
let chart = null;
const generateVisual = async () => {
    const map = await useEntryCategory().map();
    config.data.labels = computedLabels.value.map((lb: number) => map.value[lb]?.title);
    config.data.datasets = computedDatasets.value;
    if (chart) {
        chart.clear();
        chart.destroy();
    }
    chart = new Chart(
        document.getElementById(chartId) as HTMLCanvasElement,
        config
    )
}
onMounted(() => {
    setTimeout(() => {
        generateVisual();
    }, 1500);
})
defineExpose({
    generateVisual
})
</script>

<template>
    <v-sheet height="400" min-width="750" border class="position-relative">
        <canvas :id="chartId"/>
        <v-btn style="position: absolute; right: 0; top: 0;" icon="mdi-refresh" variant="text"
               @click="generateVisual"></v-btn>
    </v-sheet>
</template>

<style scoped>

</style>