<script setup lang="ts">
// import {employees} from "~/types/test";
// import Chart from "chart.js/auto";
//
// definePageMeta({
//     middleware: "protected"
// });
//
// const res = ref<any>({
//     data: {
//         labels: [-15, -10, -5, -2, -1, 0, 3, 4, 10, 15, 20, 25, 27, 30],
//         datasets: [
//             {
//                 label: 'ទិន្នន័យគ្រឿង',
//                 data: [5, 4, 1, 5, 10, 20, 10, 40, 45, 2, 50, 80, 10, 19],
//             }
//         ]
//     },
// });
// const testEmployees = employees
// const colorize = () => {
//     return (ctx: any) => {
//         const v = res.value.data.labels[ctx.parsed.x];
//         const c = v < -5 ? '#D60000'
//             : v < 0 ? '#EF9A9A'
//                 : v < 5 ? '#FFE0B2'
//                     : v < 12 ? '#C5E1A5'
//                         : '#0358B6';
//
//         return c;
//     };
// };
//
//
// function adjustRadiusBasedOnData(ctx: any) {
//     const v = ctx.parsed.y;
//     return v < 10 ? 5
//         : v < 25 ? 7
//             : v < 50 ? 9
//                 : v < 75 ? 11
//                     : 15;
// }
//
// const config: any = {
//     type: 'line',
//     data: res.value.data,
//     options: {
//         responsive: true,
//         plugins: {
//             legend: false,
//             title: {
//                 display: true,
//                 text: 'រយះពេលកម្ម៉ង',
//                 font: {
//                     size: 13,
//                 },
//                 color: 'indigo',
//                 padding: {
//                     top: 10,
//                     bottom: 10
//                 }
//             },
//             tooltip: {
//                 usePointStyle: true,
//             }
//         },
//
//         elements: {
//             point: {
//                 backgroundColor: colorize(),
//                 radius: adjustRadiusBasedOnData,
//                 hoverRadius: 0
//             }
//         },
//         scales: {
//             y: {
//                 display: true,
//                 title: {
//                     display: true,
//                     text: 'ចំនួនគ្រឿង',
//                     style: 'italic'
//                 },
//                 suggestedMin: 0,
//                 suggestedMax: 120
//             },
//             x: {
//                 display: true,
//                 title: {
//                     display: true,
//                     text: 'រយះពេល(ថ្ងៃ)',
//                     font: {
//                         color: 'blue'
//                     }
//                 },
//             },
//         }
//     },
// }
// onMounted(() => {
//     new Chart(
//         document.getElementById('testChart') as HTMLCanvasElement,
//         config
//     )
// });
// const number = ref(10);
</script>

<template>
    <div class="pa-2">
<!--        <v-sheet width="500">-->
<!--            <canvas id="testChart"></canvas>-->
<!--        </v-sheet>-->
<!--        <v-card width="700">-->
<!--            <v-sheet width="500">-->
<!--                <template v-for="employee in employees">-->
<!--                    <div>-->
<!--                        {{ employee.id }} - {{ employee.role }} -{{ employee.name }} <b>{{ employee.bloodType }}</b>-->
<!--                    </div>-->
<!--                </template>-->
<!--            </v-sheet>-->
<!--        </v-card>-->
        <TestParent>
            <TestChild></TestChild>
        </TestParent>
    </div>
</template>