<script setup lang="ts">
// {
//     label: 'Dataset 1',
//         data: Utils.numbers(NUMBER_CFG),
//     borderColor: Utils.CHART_COLORS.red,
//     backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
// },
import {useSum} from "@vueuse/math";

import Chart from "chart.js/auto";
const samples = [{"category_code":"RDE","customer_group":"សុងអ៊ី","count":1,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"ចាន់​​  ថុល","count":1,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"ចាន់​​  ថុល","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"ចាន់​​  ថុល","count":1,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"CEO","count":1,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"LY","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"SAMNANG","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"SAMNANG","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"SAMNANG","count":1,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"stock","count":1,"stage":"FINISHING","stage_status":"COMPLETED"}, {"category_code":"RDBA","customer_group":"សុងអ៊ី","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"ចាន់​​  ថុល","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"ចាន់​​  ថុល","count":1,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDBA","customer_group":"CEO","count":1,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"LY","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"SAMNANG","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"សុងអ៊ី","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"ចាន់​​  ថុល","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"ចាន់​​  ថុល","count":1,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDE","customer_group":"ចាន់​​  ថុល","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDE","customer_group":"SAMNANG","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"SAMNANG","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"SAMNANG","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDE","customer_group":"SAMNANG","count":1,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"សុងអ៊ី","count":1,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"ចាន់​​  ថុល","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"CEO","count":1,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"Nurin","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"SAMNANG","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"stock","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":1,"stage":"CASTING","stage_status":"BROKEN"}, {"category_code":"RDP","customer_group":"ចាន់​​  ថុល","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"ចាន់​​  ថុល","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"CEO","count":1,"stage":"FINISHING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"CEO","count":1,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"LY","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"LY","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"NAK","count":1,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"SAMNANG","count":1,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"SAMNANG","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":1,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":1,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"ចាន់​​  ថុល","count":1,"stage":"CASTING","stage_status":"BROKEN"}, {"category_code":"RDR","customer_group":"CEO","count":1,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"LY","count":1,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"NAK","count":1,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"NAK","count":1,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"SAMNANG","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"SAMNANG","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"SAMNANG","count":1,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"stock","count":1,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"stock","count":1,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDRM","customer_group":"សុងអ៊ី","count":1,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDRM","customer_group":"CEO","count":1,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDRM","customer_group":"CEO","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDRM","customer_group":"CEO","count":1,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDRM","customer_group":"LY","count":1,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDRM","customer_group":"LY","count":1,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"SAMNANG","count":2,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"stock","count":2,"stage":"CASTING","stage_status":"BROKEN"}, {"category_code":"RDRM","customer_group":"NAK","count":2,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDRM","customer_group":"សុងអ៊ី","count":2,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"ចាន់​​  ថុល","count":2,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"ចាន់​​  ថុល","count":2,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"ចាន់​​  ថុល","count":2,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"CEO","count":2,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"LY","count":2,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDRM","customer_group":"CEO","count":2,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"CEO","count":2,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"SAMNANG","count":2,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"CEO","count":2,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"LY","count":2,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"LY","count":2,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"SAMNANG","count":2,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"NAK","count":2,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDE","customer_group":"LY","count":2,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"CEO","count":2,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"SAMNANG","count":2,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":2,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"CEO","count":2,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"ចាន់​​  ថុល","count":3,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"CEO","count":3,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"CEO","count":3,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"SAMNANG","count":3,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"ចាន់​​  ថុល","count":3,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"LY","count":3,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":3,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"LY","count":3,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":3,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"CEO","count":3,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDE","customer_group":"CEO","count":3,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"LY","count":3,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"CEO","count":3,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"CEO","count":3,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"CEO","count":3,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"CEO","count":3,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"SAMNANG","count":3,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"CEO","count":4,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"LY","count":4,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"stock","count":4,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"សុងអ៊ី","count":4,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"SAMNANG","count":4,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"SAMNANG","count":4,"stage":"CASTING","stage_status":"COMPLETED"}, {"category_code":"RDE","customer_group":"CEO","count":4,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"ចាន់​​  ថុល","count":4,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDN","customer_group":"CEO","count":4,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"CEO","count":5,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"CEO","count":5,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDBA","customer_group":"សុងអ៊ី","count":5,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDBA","customer_group":"CEO","count":5,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDB","customer_group":"LY","count":5,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":5,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"SAMNANG","count":5,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":5,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"សុងអ៊ី","count":5,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"CEO","count":5,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"CEO","count":6,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDB","customer_group":"LY","count":6,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"CEO","count":7,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":7,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":7,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":7,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"សុងអ៊ី","count":8,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":8,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"LY","count":8,"stage":"ASSEMBLY","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"CEO","count":8,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":8,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"CEO","count":8,"stage":"DESIGNING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"LY","count":8,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"CEO","count":10,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":10,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"LY","count":10,"stage":"ASSEMBLY","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":13,"stage":"PRINTING","stage_status":"COMPLETED"}, {"category_code":"RDN","customer_group":"CEO","count":15,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"NAK","count":18,"stage":"SETTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"ចាន់​​  ថុល","count":19,"stage":"PRINTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDR","customer_group":"LY","count":19,"stage":"CASTING","stage_status":"IN_PROGRESS"}, {"category_code":"RDE","customer_group":"សុងអ៊ី","count":20,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDRM","customer_group":"សុងអ៊ី","count":32,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDP","customer_group":"សុងអ៊ី","count":34,"stage":"DESIGNING","stage_status":"COMPLETED"}, {"category_code":"RDR","customer_group":"សុងអ៊ី","count":76,"stage":"PRINTING","stage_status":"COMPLETED"}]
const computedLabels = computed(() => {
    return [...new Set(samples.map(sp => sp.stage))];
});
const computedDatasets = computed(() => {
    return [...new Set(samples.map(sp => sp.stage_status))].map(sp => {
        return {
            label: sp,
            color: '#'+(Math.random()*0xFFFFFF<<0).toString(16),
            data: computedLabels.value.map(lb => useSum(samples.filter(item => item.stage == lb && item.stage_status == sp).map(item => item.count)).value)
        }
    })
})
const datasets = [
    {
        label: 'weightTotal',
        key: 'totalWeightInit',
        color: 'blue',
    },
    {
        label: 'weightUpdate',
        key: 'totalWeightUpdate',
        color: 'lightblue',
    },
    {
        label: 'remnant',
        key: 'totalWeightRemaining',
        color: 'grey',
    },
    {
        label: 'loss',
        key: 'totalWeightLoss',
        color: 'red',
    },
];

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
                text: 'Chart.js Radar Chart'
            }
        }
    },
};
let chart = null;
const generateVisual = () => {
    config.data.labels = computedLabels.value;
    config.data.datasets = computedDatasets.value;
    console.log(config)
    if(chart) {
        chart.clear();
        chart.destroy();
    }
    chart = new Chart(
        document.getElementById('reportJewelryRadar') as HTMLCanvasElement,
        config
    )
}
</script>

<template>
    <v-sheet height="400" min-width="780" class="position-relative">
        <canvas id="reportJewelryRadar" />
        <v-btn style="position: absolute; right: 0; top: 0;" icon="mdi-refresh" variant="text" @click="generateVisual"></v-btn>
    </v-sheet>
</template>

<style scoped>

</style>