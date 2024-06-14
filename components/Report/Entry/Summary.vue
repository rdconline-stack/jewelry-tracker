<script setup lang="ts">
import Chart from "chart.js/auto";

const prop = withDefaults(defineProps<{
        summary: any;
        colors?: any;
    }>(),
    {
        colors: ['#3F51B5', '#1B5E20', '#FFB300', '#BCAAA4', '#B0BEC5', '#D32F2F']
    }
)
const dataDisplay = computed(() => {
    const labels = [];
    const datasets: any[] = [
        {
            data: [],
            backgroundColor: prop.colors
        },
    ]
    if (prop.summary) {
        for (const [key, value] of Object.entries(prop.summary)) {
            labels.push(`${$t(key)}: ${value}`);
            datasets[0].data.push(value);
        }
    }
    return {
        labels, datasets
    }
})
const config: any = {
    type: 'pie',
    data: dataDisplay.value,
    options: {
        responsive: true,
        interaction: {
            intersect: false,
        },
        plugins: {
            legend: true,
            title: {
                display: true,
                text: $t('summary'),
                font: {
                    size: 16,
                },
                color: 'indigo',
                padding: {
                    top: 15,
                    bottom: 15
                }
            },
            tooltip: {
                usePointStyle: true,
            }
        },
    },
}
onMounted(() => {
    new Chart(
        document.getElementById('summaryChart') as HTMLCanvasElement,
        config
    )
})
</script>

<template>
    <v-card class="pa-5 pt-1" width="500" height="500">
        <canvas id="summaryChart"></canvas>
    </v-card>
</template>

<style scoped>

</style>