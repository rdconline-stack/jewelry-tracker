<script setup lang="ts">
import type {JewelryDetail} from "~/types/report";
import type {Header} from "~/types/type";
import {calculateDuration, calculatePercent, colorWarn, total} from "~/types/util";

defineProps<{filter: any}>()

const queries = computed(() => useRoute().query.jewelryIds)
const jewelryIdsComputed = computed(() => {
    if (typeof queries.value !== "string") {
        if (queries.value) {
            return queries.value.map(i => Number(i));
        }
    }
    return []
})
const loading = ref(false);
const dialog = ref(false);
const headers: Header[] = [
    {
        align: 'center',
        key: 'index',
        sortable: false,
        title: $t('index'),
        width: 20,
        value: (item: any) => `${item.index}.`
    },
    {
        align: 'center',
        key: 'entryInfo',
        sortable: true,
        title: $t('info') + $t('entry'),
        width: 140
    },
    {
        align: 'center',
        key: 'info',
        sortable: false,
        title: $t('jewelryInfo'),
        fixed: true,
        width: 300
    },
    {
        align: 'start',
        key: 'createdBy',
        sortable: false,
        title: $t('createdBy'),
    },
    {
        align: 'start',
        key: 'createdAt',
        sortable: false,
        title: $t('createdAt'),
    },
    {
        title: $t('duration'),
        key: 'duration',
        align: 'center',
        width: 110,
        sortable: false
    },
    {
        title: $t('updatedAt'),
        key: 'updatedAt',
        align: 'end',
        sortable: false
    },
    {
        align: 'center',
        key: 'weightInit',
        sortable: false,
        title: $t('weightInit'),
        width: 120
    },
    {
        align: 'center',
        key: 'weightJeweller',
        sortable: false,
        title: $t('weightJeweller'),
        width: 120
    },
    {
        align: 'center',
        key: 'weightSpare',
        sortable: false,
        title: $t('weightSpare'),
        width: 120
    },
    {
        align: 'center',
        key: 'weightLoss',
        sortable: false,
        title: $t('average') + $t('loss'),
        width: 130
    },
    {
        align: 'end',
        key: 'weightUpdate',
        sortable: false,
        title: $t('weightUpdate'),
        minWidth: '120'
    },


]
const jewelries = ref<JewelryDetail[]>([
    {
        index: 1,
        id: 5,
        referenceManufacturing: null,
        createdAt: 'Fri May 22 2024 10:29:38 GMT+0700 (Indochina Time)',
        updatedAt: 'Fri May 22 2024 17:30:38 GMT+0700 (Indochina Time)',
        createdBy: 34,
        entryId: 3,
        categoryId: 3,
        entryNumber: 'ENT00120',
        jewellerIds: [14, 53],
        jewelryCode: 'RDHM00123',
        materialCode: 'K',
        netLevel: 70,
        photoUrl: '',
        remarks: '',
        weightInit: 1208,
        weightJeweller: 1158,
        weightLoss: 20,
        weightSpare: 0,
        weightUpdate: 1258,
        customerName: 'IMP starlets',
        customerGroup: 'CE0'
    },
    {
        index: 2,
        id: 6,
        referenceManufacturing: '1237',
        createdAt: 'Fri May 24 2024 10:29:38 GMT+0700 (Indochina Time)',
        updatedAt: 'Fri May 25 2024 11:40:38 GMT+0700 (Indochina Time)',
        createdBy: 89,
        entryId: 3,
        categoryId: 3,
        entryNumber: 'ENT00120',
        jewellerIds: [14, 53],
        jewelryCode: 'RDM00123',
        materialCode: 'K',
        netLevel: 60,
        photoUrl: '',
        remarks: '',
        weightInit: 2500,
        weightJeweller: 2500,
        weightLoss: 60,
        weightSpare: 0,
        weightUpdate: 2400,
        customerName: 'IMP starlets',
        customerGroup: 'CE0'
    },
    {
        index: 2,
        id: 7,
        referenceManufacturing: '1237',
        createdAt: 'Fri May 24 2024 10:29:38 GMT+0700 (Indochina Time)',
        updatedAt: 'Fri May 25 2024 11:40:38 GMT+0700 (Indochina Time)',
        createdBy: 88,
        entryId: 3,
        categoryId: 3,
        entryNumber: 'ENT00120',
        jewellerIds: [14, 53],
        jewelryCode: 'RDM00123',
        materialCode: 'K',
        netLevel: 60,
        photoUrl: '',
        remarks: '',
        weightInit: 700,
        weightJeweller: 600,
        weightLoss: 20,
        weightSpare: 100,
        weightUpdate: 580,
        customerName: 'IMP starlets',
        customerGroup: 'CE0'
    }
])
const fetchJewelry = () => {
    // console.log('', jewelryIds)
    jewelries.value = jewelries.value.filter(element => jewelryIdsComputed.value.some(jw => jw === element.id));
}
const totalComputed = computed(() => {
    const init = total(jewelries.value.map((element: any) => element.weightInit));
    const jeweller = total(jewelries.value.map((element: any) => element.weightJeweller));
    const spare = total(jewelries.value.map((element: any) => element.weightSpare));
    const loss = total(jewelries.value.map((element: any) => element.weightLoss));
    return {
        init,
        jeweller,
        spare,
        loss
    }
})

onMounted(() => {
    useStaff().list();
    useEntryCategory().list();
    fetchJewelry();
})


</script>

<template>
    <div>
        <v-data-table-server
            height="675"
            hover
            :headers="headers"
            :items="jewelries"
            :items-length="jewelries.length"
            :items-per-page="25"
            :loading="loading"
            :items-per-page-text="$t('itemsPerPageText')"
            @update:model-value="fetchJewelry"
        >
            <template #footer.prepend>
                <div class="mx-2">
                    <v-btn
                        :loading="loading"
                        :disabled="loading"
                        variant="tonal"
                        :text="$t('summary')"
                        append-icon="mdi-chart-box"
                        @click="dialog=true"
                    ></v-btn>
                    {{ $t('total') }}:
                    <span>{{ $t('init') }}</span>: <b class="text-indigo-accent-4 mx-1">{{ totalComputed.init }}</b>
                    <span>{{ $t('jeweller') }}</span>: <b class="text-success mx-1">{{ totalComputed.jeweller }}</b>
                    <span>{{ $t('spare') }}</span>: <b class="mx-1">{{ totalComputed.spare }}</b>
                    <span>{{ $t('loss') }}</span>: <b class="text-error mx-1">{{ totalComputed.loss }}
                    <v-chip
                        class="font-weight-bold"
                        size="small"
                        :text="calculatePercent(totalComputed.loss, totalComputed.jeweller, 2).display.value"
                        :color="colorWarn(calculatePercent(totalComputed.loss, totalComputed.jeweller).calculate.value)"
                    />
                </b>
                </div>
            </template>
            <template #no-data>
                <UtilEmpty
                    :title="$t('noData')"
                />
            </template>
            <template #loading>
                <v-skeleton-loader
                    type="list-item@2"
                ></v-skeleton-loader>
            </template>
            <template #item.entryInfo="{item}">
                <div class="d-flex flex-column ga-1 py-2 align-start">
                    <div>
                        {{ item.entryNumber }}({{ item.id }})
                    </div>
                    <div>
                        <LogicEntryCategory :id="item.categoryId" #="{title, icon, color}">
                            <v-chip
                                size="small"
                                class="font-weight-bold"
                                variant="elevated"
                                label
                                :text="title"
                                :append-icon="icon"
                                :color="color"
                            />
                        </LogicEntryCategory>
                    </div>
                </div>
            </template>
            <template #item.info="{item}">
                <v-sheet border class="d-flex flex-row ga-1 pa-1 align-start">
                    <UtilImage
                        :id="item.photoUrl"
                        :height="70"
                        :width="90"
                        :aspect-ratio="5/6"
                        :dialog="true"
                    />
                    <div class="flex-fill d-flex flex-column align-start">
                        <div>{{ item.jewelryCode }}</div>
                        <div class="d-flex ga-1">
                            <v-chip
                                label
                                size="small"
                                :color="item.referenceManufacturing ? 'indigo': 'success'"
                            >{{ item.referenceManufacturing ? $t('manufacturing') : $t('fix') }}
                            </v-chip>
                            <v-chip
                                label
                                size="small"
                                variant="text"
                            >{{ item.materialCode }}-{{ item.netLevel }} %
                            </v-chip>
                        </div>
                        <div>
                            <div v-if="item.size">{{ item.size }}</div>
                            <div v-if="item.grade">-{{ item.grade }}</div>
                        </div>
                        <div>
                            {{ item.customerGroup }}-{{ item.customerName }}
                        </div>
                    </div>
                </v-sheet>
            </template>
            <template #item.createdAt="{value}">
                <UtilDateView
                    class="text-caption"
                    :show-day="true"
                    :date="value"
                    format="DD/MM/YYYY hh:mm A"
                />
            </template>
            <template #item.duration={item}>
                <div v-if="item.updatedAt">
                    {{ calculateDuration(new Date(item.createdAt), new Date(item.updatedAt)).displayDate.value }}
                </div>
            </template>
            <template #item.updatedAt="{value}">
                <UtilDateView
                    v-if="value"
                    class="text-caption align-end"
                    :show-day="true"
                    :date="value"
                    format="DD/MM/YYYY hh:mm A"
                />
            </template>
            <template #item.createdBy="{value}">
                <LogicStaff :id="value" #="{fullName, avatarUrl}">
                    <v-card
                        width="220"
                        border
                        elevation="0"
                        class="pa-2 my-1 d-flex flex-row align-center justify-space-between"
                    >
                        <v-avatar size="40">
                            <UtilImage
                                :src="avatarUrl"
                            />
                        </v-avatar>
                        <div class="text-right flex-fill">{{ fullName }}</div>
                    </v-card>
                </LogicStaff>
            </template>
            <template #item.weightLoss="{item, value}">
                <div v-if="value">
                    {{ $t('loss') }}: <b class="text-error">{{ value }}</b>
                    <v-chip
                        class="font-weight-bold"
                        size="small"
                        :text="calculatePercent(value, item.weightJeweller, 1).display.value"
                        :color="colorWarn(calculatePercent(value, item.weightJeweller).calculate.value)"
                    />
                </div>
            </template>
        </v-data-table-server>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            width="500"
            height="500"
            no-click-animation
        >
            <ReportEntrySummary
                :summary="totalComputed"
                :colors="['#1A237E','#7CB342','#78909C', '#B71C1C']"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>