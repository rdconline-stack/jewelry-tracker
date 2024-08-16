<script setup lang="ts">
import Chart from "chart.js/auto";
defineProps<{filter: any}>()

const deadlineChart = shallowRef();

const renderDeadline = (config) => {
    // useChart().generateVisual('deadlinebar', config, deadlineChart);
    if (deadlineChart.value) {
        // deadlineChart.value.clear();
        // deadlineChart.value.destroy();
        deadlineChart.value.data.datasets = config.data.datasets; // Would update the first dataset's value of 'March' to be 50
        deadlineChart.value.data.labels = config.data.labels; // Would update the first dataset's value of 'March' to be 50

        deadlineChart.value.update(); // Calling update now animates the position of March from 90 to 50.

    }else {
        deadlineChart.value = new Chart(
            document.getElementById('deadlinebar') as HTMLCanvasElement,
            config
        );

    }

// Create a new chart with a fresh canvas element

}
</script>

<template>
	<div>

        <v-card >
            <v-card-title>{{$t('currentActivity')}}</v-card-title>
            <div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
                <ReportDashboardActiveEntryPolar/>
                <ReportDashboardJewelryRadar />
                <v-sheet height="400" width="100%" border class="position-relative">
                <LogicChartUnfinished #="{deadlinebar}">
                    <div style="width: 1900px; height: 400px">
                        <canvas id="deadlinebar" style="height:400px; width:calc(98%);"/>
                    </div>
                        <v-btn style="position: absolute; right: 0; top: 0;" icon="mdi-refresh" variant="text"
                               @click="renderDeadline(deadlinebar)"></v-btn>
                </LogicChartUnfinished>
                </v-sheet>
            </div>
        </v-card>
        <v-card >
            <v-card-title>{{$t('historyActivity')}}</v-card-title>
            <div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
                <ReportDashboardByEntryDetail />
                <ReportDashboardByStaffEntryDetailActive />
                <ReportDashboardByStaff />
            </div>
        </v-card>
	</div>
</template>

<style scoped>

</style>