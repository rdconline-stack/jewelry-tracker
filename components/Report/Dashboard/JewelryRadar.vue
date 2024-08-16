<script setup lang="ts">
// {
//     label: 'Dataset 1',
//         data: Utils.numbers(NUMBER_CFG),
//     borderColor: Utils.CHART_COLORS.red,
//     backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
// },
const chartId = `radar${new Date().getTime()}`;
import {useSum} from "@vueuse/math";

import Chart from "chart.js/auto";
const currentStages = inject<any[]>('currentStages');
const computedLabels = computed(() => {
    return <string[]>[...new Set((currentStages?.value || []).map(sp => sp.stage))];
});
const computedDatasets = computed(() => {
    return [...new Set((currentStages?.value || []).map(sp => sp.stageStatus))].map(sp => {
        return {
            label: $t(sp),
            color: '#'+(Math.random()*0xFFFFFF<<0).toString(16)+'50',
            pointStyle: 'circle',
            pointRadius: 5,
            pointHoverRadius: 10,
            data: computedLabels.value.map(lb => useSum((currentStages?.value || []).filter(item => item.stage == lb && item.stageStatus == sp).map(item => item.count)).value)
        }
    })
})

const config: any = {
    type: 'radar',
    data: {
        labels: [],
        datasets: []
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
let chart = null;
const generateVisual = () => {
    config.data.labels = computedLabels.value.map((lb: string) => $t(lb));
    config.data.datasets = computedDatasets.value;
    if(chart) {
        chart.clear();
        chart.destroy();
    }
    chart = new Chart(
        document.getElementById(chartId) as HTMLCanvasElement,
        config
    )
}
onMounted( () => {
    watchEffect(() => {
        if(computedLabels.value) {
            generateVisual();
        }
    })
})
defineExpose({
    generateVisual
})
</script>

<template>
    <v-sheet height="400" min-width="400" border class="position-relative">
        <canvas :id="chartId" />
        <v-btn style="position: absolute; right: 0; top: 0;" icon="mdi-refresh" variant="text" @click="generateVisual"></v-btn>
    </v-sheet>
</template>

<style scoped>

</style>