<script setup lang="ts">
import type {Header} from "~/types/type";

interface ItemData {
    entryNumber: string;
    categoryEntryId: number;
    weightInit: number;
    photos: string[];
    createdAt: string;
    weightMetalAdd: number;
    weightMetalRemaining: number;
    weightStoneAdd: number;
    weightStoneRemaining: number;
    weightUpdate: number;
    weightLoss: number;
    weightJeweller: number;
    weightSpare: number;
}

const headers: Header[] = [
    {
        title: 'Nº',
        key: 'index',
        width: 20,
        sortable: false,
        align: 'center'
    },
    {
        title: 'រូបភាព',
        key: 'photo',
        value: 'photos',
        width: 120,
        sortable: false,
        align: 'center'
    },
    {
        title: 'ID',
        key: 'entry',
        align: 'start'
    },
    {
        title: 'ទម្ងន់ដើម',
        key: 'weightInit',
        align: 'start',
        sortable: false
    },
    {
        title: 'ទម្ងន់ប្រើប្រាស់ជាង',
        key: 'weightJeweller',
        align: 'end',
        sortable: false
    },
    {
        title: 'ទម្ងន់គ្រឿងសល់',
        key: 'weightSpare',
        align: 'end',
        sortable: false
    },
    {
        title: 'ទម្ងន់លោហះ 〰',
        key: 'weightMetal',
        align: 'center',
        sortable: false,
        width: 125
    },
    {
        title: 'ទម្ងន់ត្បូង 💎',
        key: 'weightStone',
        align: 'center',
        sortable: false,
        width: 120
    },
    {
        title: 'ទម្ងន់ចុងក្រោយ',
        key: 'weightUpdate',
        align: 'center',
        sortable: false
    },
    {
        title: 'ទម្ងន់បាត់(-)',
        key: 'weightLoss',
        align: 'center',
        sortable: false,
        width: 120
    },
    {
        title: 'កាលបរិច្ឆេទដើម',
        key: 'createdAt',
        align: 'end',
        sortable: false
    }
]
const itemServer = ref<ItemData[]>([
    {
        entryNumber: 'ENT0012',
        categoryEntryId: 1,
        weightInit: 2540,
        photos: [],
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        weightMetalAdd: 500,
        weightMetalRemaining: 300,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 234,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0013',
        categoryEntryId: 2,
        weightInit: 5490,
        photos: [],
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 230,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0014',
        categoryEntryId: 2,
        weightInit: 5490,
        photos: [],
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 234,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0015',
        categoryEntryId: 8,
        weightInit: 2186,
        photos: [],
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 3,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0017',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    }, {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    },
    {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    }, {
        entryNumber: 'ENT0016',
        categoryEntryId: 1,
        weightInit: 2186,
        photos: [],
        createdAt: '2024-03-04T15:58:06.326899+07:00',
        weightMetalAdd: 0,
        weightMetalRemaining: 0,
        weightStoneRemaining: 0,
        weightStoneAdd: 0,
        weightUpdate: 2834,
        weightLoss: 100,
        weightJeweller: 2839,
        weightSpare: 0,
    }
]);
const entryCategoryMap = await useEntryCategory().map();
const getTotalLoss = computed(() => {
    if (itemServer.value) {
        return itemServer.value.map(a => a.weightLoss).reduce((a, b) => a + b, 0);
    }
    return 'error'
})
</script>

<template>
    <v-sheet border>
        <v-data-table-server
            :headers="headers"
            :items="itemServer"
            :items-length="itemServer.length"
            :height="$vuetify.display.height- 160"
            fixed-header
            fixed-footer
        
        >
            <template #top>
                <div class="text-center py-4 font-weight-bold text-decoration-underline">
                    បាតបង់តាមបញ្ជី
                </div>
                <v-divider></v-divider>
            </template>
            <template #footer.prepend>
                <v-divider></v-divider>
                <div class="px-2 d-flex flex-row align-center ga-3">
                    <div>
                        បាត់សរុប៖
                        <b class="text-error">{{ getTotalLoss }}</b>
                    </div>
                    <v-btn
                        variant="elevated"
                        text="print"
                    ></v-btn>
                </div>
            </template>
            <template #no-data>
                <v-icon class="mx-2" color="error">mdi-alert-box-outline</v-icon>
                <span class="text-body-2 text-error text-uppercase">no data</span>
            </template>
            
            <template #item.index="{index}">
                <strong>{{ index + 1 }}.</strong>
            </template>
            <template #item.photo="{value}">
                <UtilPhotos
                    :width="120"
                    :src="value"
                    :cover="true"
                    :dialog="true"
                />
            </template>
            <template #item.entry="{item}">
                <div class="d-flex flex-column text-body-2 font-weight-bold ga-1">
                    <div>{{ item.entryNumber }}</div>
                    <div>
                        <v-chip
                            label
                            size="small"
                            class="font-weight-bold"
                            :text="entryCategoryMap[item.categoryEntryId].title"
                            :prepend-icon="entryCategoryMap[item.categoryEntryId].icon"
                            :color="entryCategoryMap[item.categoryEntryId].color"
                        >
                        </v-chip>
                    </div>
                </div>
            </template>
            <template #item.weightInit="{value}">
                <b class="text-error">{{ value }}</b>
            </template>
            <template #item.weightMetal="{item}">
                <div class="d-flex flex-column align-start">
                    <div>បន្ថែម៖ <span class="text-error">{{ item.weightMetalAdd }}</span></div>
                    <div>ទទួល៖ <span class="text-indigo">{{ item.weightMetalRemaining }}</span></div>
                </div>
            </template>
            <template #item.weightStone="{item}">
                <div class="d-flex flex-column align-start">
                    <div>បន្ថែម៖ <span class="text-error">{{ item.weightStoneAdd }}</span></div>
                    <div>ទទួល៖ <span class="text-indigo">{{ item.weightStoneRemaining }}</span></div>
                </div>
            </template>
            <template #item.weightLoss="{value}">
                <span class="text-error">{{ value }}</span>
            </template>
            <template #item.createdAt="{value}">
                <div class="d-flex align-end justify-end">
                    <UtilDateView
                        class="text-end"
                        :date="value"
                        format="DD/MM/YYYY HH:MM A"
                    
                    />
                </div>
            </template>
        </v-data-table-server>
    </v-sheet>
</template>

<style scoped>

</style>