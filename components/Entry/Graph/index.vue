<script setup lang="ts">
interface Props {
    entry: any;
}

const prop = defineProps<Props>();
const emit = defineEmits(['close'])
const entryCategoryMap = await useEntryCategoryMap();

import Chart from "chart.js/auto";

const res = ref<any>({
    data: {
        labels: [-15, -10, -5, -2, -1, 0, 3, 4, 10, 15, 20, 25, 27, 30],
        datasets: [
            {
                label: 'ទិន្នន័យគ្រឿង',
                data: [5, 4, 1, 5, 10, 20, 10, 40, 45, 2, 50, 80, 10, 19],
            }
        ]
    },
});
const colorize = () => {
    return (ctx: any) => {
        const v = res.value.data.labels[ctx.parsed.x];
        const c = v < -5 ? '#D60000'
            : v < 0 ? '#EF9A9A'
                : v < 5 ? '#FFE0B2'
                    : v < 12 ? '#C5E1A5'
                        : '#0358B6';
        
        return c;
    };
};


function adjustRadiusBasedOnData(ctx: any) {
    const v = ctx.parsed.y;
    return v < 10 ? 5
        : v < 25 ? 7
            : v < 50 ? 9
                : v < 75 ? 11
                    : 15;
}
const config: any = {
    type: 'line',
    data: res.value.data,
    options: {
        responsive: true,
        plugins: {
            legend: false,
            title: {
                display: true,
                text: 'រយះពេលកម្ម៉ង',
                font: {
                    size: 13,
                },
                color: 'indigo',
                padding: {
                    top: 10,
                    bottom: 10
                }
            },
            tooltip: {
                usePointStyle: true,
            }
        },
        
        elements: {
            point: {
                backgroundColor: colorize(),
                radius: adjustRadiusBasedOnData,
                hoverRadius: 0
            }
        },
        scales: {
            y: {
                display: true,
                title: {
                    display: true,
                    text: 'ចំនួនគ្រឿង',
                    style: 'italic'
                },
                suggestedMin: 0,
                suggestedMax: 120
            },
            x: {
                display: true,
                title: {
                    display: true,
                    text: 'រយះពេល(ថ្ងៃ)',
                    font: {
                        color: 'blue'
                    }
                },
            },
        }
    },
}
onMounted(() => {
    new Chart(
        document.getElementById('testChart') as HTMLCanvasElement,
        config
    )
})
</script>

<template>
    <v-card width="auto">
        <v-card-title class="text-body-2">
            <v-icon>mdi-finance</v-icon>
            <span>
                ក្រាបដំណើរការបញ្ជី {{ entry.entryNumber }}
                <v-chip
                    size="small"
                    class="font-weight-bold"
                    :append-icon="entryCategoryMap[entry.categoryId].icon"
                    :text="entryCategoryMap[entry.categoryId].title"
                    :color="entryCategoryMap[entry.categoryId].color"
                ></v-chip>
            </span>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
            <v-sheet width="700">
                <canvas id="testChart"></canvas>
            </v-sheet>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                text="close"
                variant="flat"
                color="error"
                @click="emit('close')"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>