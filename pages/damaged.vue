<script setup lang="ts">
import type {Header, Jewelry, Util, Weight} from '~/types/type'
import {useDebounceFn} from "@vueuse/core";

const filter = ref<any>({
    status: null,
    search: null
})
type WeightType = Pick<Weight, 'weightInit'>;
type ItemType = Omit<Jewelry & Util & WeightType, 'jewellerIds' | 'categoryId' | 'referenceManufacturing'>;
const loading = ref(false);
const loadingMerge = ref(false);
const dialog = ref(false);
const selectedItem = ref<ItemType>();
const status = ref<any[]>([
    {
        title: $t('merged'),
        value: 'merged'
    },
    {
        title: $t('unmerged'),
        value: 'unmerged'
    },
])
const headers = ref<Header[]>([
    {
        title: $t('index'),
        key: 'index',
        width: 20,
        align: 'center',
        sortable: false,
    },
    {
        title: $t('entryInfo'),
        key: 'entryInfo',
        width: 220,
        align: 'start',
        sortable: false,
        value: (item: ItemType) => item.entryId,
    },
    {
        title: $t('jewelryInfo'),
        key: 'jwInfo',
        align: 'center',
        sortable: false
    },

    {
        title: $t('createdBy'),
        key: 'createdBy',
        sortable: false,
        align: 'end'
    },
    {
        title: $t('createdAt'),
        key: 'createdAt',
        sortable: false,
        align: 'end'
    },
    {
        title: $t('updatedBy'),
        key: 'updatedBy',
        sortable: false,
        align: 'end'
    },
    {
        title: $t('updatedAt'),
        key: 'updatedAt',
        sortable: false,
        align: 'end'
    },
    {
        title: $t('merge'),
        key: 'merge',
        sortable: false,
        align: 'end'
    },
])
const items = ref<ItemType[]>([
    {
        index: 1,
        id: 1,
        entryId: 1,
        entryNumber: 'ENT001',
        jewelryCode: 'RDHM00012',
        materialCode: 'K',
        netLevel: 70,
        createdBy: 11,
        createdAt: 'Fri May 22 2024 12:00:38 GMT+0700 (Indochina Time)',
        updatedBy: 11,
        updatedAt: 'Fri May 22 2024 19:00:38 GMT+0700 (Indochina Time)',
        photoUrl: '',
        weightInit: 300
    },
    {
        index: 2,
        id: 2,
        entryId: 2,
        entryNumber: 'ENT002',
        jewelryCode: 'RDHM00012>0012',
        materialCode: 'K',
        netLevel: 70,
        createdBy: 11,
        createdAt: 'Fri May 22 2024 12:00:38 GMT+0700 (Indochina Time)',
        updatedBy: null,
        updatedAt: null,
        photoUrl: '',
        weightInit: 500
    },
    {
        index: 3,
        id: 3,
        entryId: 2,
        entryNumber: 'ENT002',
        jewelryCode: 'RDHM00013>00XT',
        materialCode: 'S',
        netLevel: 100,
        createdBy: 9,
        createdAt: 'Fri Jun 02 2024 12:00:38 GMT+0700 (Indochina Time)',
        updatedBy: null,
        updatedAt: null,
        photoUrl: '',
        weightInit: 200
    },
    {
        index: 4,
        id: 4,
        entryId: 2,
        entryNumber: 'ENT0023',
        jewelryCode: 'RDM013>00XT',
        materialCode: 'S',
        netLevel: 100,
        createdBy: 9,
        createdAt: 'Fri Jun 02 2024 12:00:38 GMT+0700 (Indochina Time)',
        updatedBy: null,
        updatedAt: null,
        photoUrl: '',
        weightInit: 200
    },
    {
        index: 5,
        id: 5,
        entryId: 3,
        entryNumber: 'ENT0025',
        jewelryCode: 'RDM013>00XT',
        materialCode: 'S',
        netLevel: 100,
        createdBy: 9,
        createdAt: 'Fri Jun 02 2024 12:00:38 GMT+0700 (Indochina Time)',
        updatedBy: null,
        updatedAt: null,
        photoUrl: '',
        weightInit: 200
    },
    {
        index: 6,
        id: 6,
        entryId: 1,
        entryNumber: 'ENT0025',
        jewelryCode: 'RDM013>00XT',
        materialCode: 'S',
        netLevel: 100,
        createdBy: 9,
        createdAt: 'Fri Jun 02 2024 12:00:38 GMT+0700 (Indochina Time)',
        updatedBy: null,
        updatedAt: null,
        photoUrl: '',
        weightInit: 200
    }
])
const fetchData = () => {
    loading.value = true;
    setTimeout(() => {
        loading.value = false;
    }, 1300)
}
const updatePerPage = (event: any) => {
    console.log('update per page', event);
}
const openMergeToEntry = (item: ItemType) => {
    dialog.value = true
    selectedItem.value = item;
}
const submitMergeToEntry = () => {
    loadingMerge.value = true;
    setTimeout(() => {
        loadingMerge.value = false;
        dialog.value = false;
        fetchData();
    }, 1200)
}
const debounceFetch = useDebounceFn(fetchData, 1000)
onMounted(() => {
    fetchData();
    useEntryCategory().list();
    useStaff().list();
})

</script>

<template>
    <div>
        <div class="pa-2 d-flex flex-row align-center ga-2">
            <v-sheet width="200">
                <v-select
                    :label="$t('status')"
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    :items="status"
                    v-model="filter.status"
                    @update:model-value="fetchData"
                    clearable
                >

                </v-select>
            </v-sheet>
            <v-sheet width="250">
                <v-text-field
                    :label="$t('search')"
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    @update:model-value="debounceFetch"
                    v-model="filter.search"
                    clearable
                ></v-text-field>
            </v-sheet>
            <v-btn
                @click="fetchData"
                icon="mdi-magnify"
            ></v-btn>
        </div>
        <v-divider></v-divider>
        <v-data-table-server
            :headers="headers"
            :loading="loading"
            :items="items || []"
            :items-length="items.length"
            :height="$vuetify.display.height - 176"
            :items-per-page="25"
            :items-per-page-text="$t('itemsPerPageText')"
            hover
            @update:items-per-page="updatePerPage"
        >
            <template #loading>
                <v-skeleton-loader type="list-item-two-line@2"/>
            </template>
            <template #no-data>
                <UtilEmpty
                    :title="$t('noData')"
                />
            </template>
            <template #item.entryInfo="{value, item}">
                <div class="d-flex flex-column align-baseline ga-1 py-2">
                    <LogicEntryCategory :id="value" #="{icon,color,title}">
                        <v-chip
                            size="small"
                            label
                            variant="flat"
                            :text="title"
                            :color="color"
                            :prepend-icon="icon"
                        />
                    </LogicEntryCategory>
                    <div>{{ item.entryNumber }}</div>
                </div>
            </template>
            <template #item.jwInfo="{item}">
                <div class="d-flex justify-center py-1">
                    <UtilJewelryInformation
                        :elevation="1"
                        :width="320"
                        :item="item"
                    />
                </div>
            </template>
            <template #item.createdBy="{value}">
                <div class="d-flex justify-end">
                    <LogicStaff :id="value" #="{fullName, avatarUrl}">
                        <v-sheet min-width="220"
                                 class="pa-2 rounded d-flex flex-row align-center justify-space-between flex-row-reverse"
                                 border>
                            <div>{{ fullName }}</div>
                            <v-avatar size="40">
                                <UtilImage
                                    :aspect-ratio="1"
                                    :src="avatarUrl"
                                />
                            </v-avatar>
                        </v-sheet>
                    </LogicStaff>
                </div>
            </template>
            <template #item.createdAt="{value}">
                <div class="d-flex justify-end">
                    <UtilDateView
                        :date="value"
                        format="DD/MM/YYYY hh:mm A"
                        :show-day="true"
                    />
                </div>
            </template>
            <template #item.updatedBy="{value}">
                <div class="d-flex justify-end">
                    <LogicStaff
                        :id="value"
                        #="{fullName, avatarUrl}"
                        v-if="value"
                    >
                        <v-sheet min-width="220"
                                 class="pa-2 rounded d-flex flex-row align-center justify-space-between flex-row-reverse"
                                 border>
                            <div>{{ fullName }}</div>
                            <v-avatar size="40">
                                <UtilImage
                                    :aspect-ratio="1"
                                    :src="avatarUrl"
                                />
                            </v-avatar>
                        </v-sheet>
                    </LogicStaff>
                </div>
            </template>
            <template #item.updatedAt="{value}">
                <div class="d-flex justify-end" v-if="value">
                    <UtilDateView
                        :date="value"
                        format="DD/MM/YYYY hh:mm A"
                        :show-day="true"
                    />
                </div>
            </template>
            <template #item.merge="{item}">
                <div v-if="item.updatedAt">
                    <v-btn
                        disabled
                        :text="$t('checked')"
                        color="success"
                        append-icon="mdi-checkbox-marked-circle-outline"
                    />
                </div>
                <div v-if="!item.updatedAt">
                    <v-btn
                        @click="openMergeToEntry(item)"
                        variant="tonal"
                        :text="$t('merge')"
                        color="indigo"
                        append-icon="mdi-merge"
                        class="font-weight-bold"
                    />
                </div>
            </template>
        </v-data-table-server>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            persistent
            width="auto"
        >
            <v-card
                v-if="selectedItem"
            >
                <v-card-title class="text-body-2">
                    {{ $t('merge') }}?
                </v-card-title>
                <v-divider></v-divider>
                <div class="d-flex flex-row pa-2 align-center ga-5">
                    <div class="d-flex justify-center py-1">
                        <UtilJewelryInformation
                            :elevation="1"
                            :width="320"
                            :item="selectedItem"
                        />
                    </div>
                    <div class="d-flex flex-column align-center">
                        <div>{{ $t('merge') }}</div>
                        <v-icon size="large">mdi-arrow-expand-right</v-icon>
                    </div>
                    <v-sheet border class="d-flex flex-column align-baseline ga-1 pa-2">
                        <LogicEntryCategory :id="selectedItem.entryId" #="{icon,color,title}">
                            <v-chip
                                label
                                variant="flat"
                                :text="title"
                                :color="color"
                                :prepend-icon="icon"
                            />
                        </LogicEntryCategory>
                        <div>{{ selectedItem.entryNumber }}</div>
                    </v-sheet>
                </div>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-btn
                        :text="$t('close')"
                        @click="dialog = false"
                    />
                    <v-spacer></v-spacer>
                    <v-btn
                        :loading="loadingMerge"
                        variant="flat"
                        :text="$t('submit')"
                        @click="submitMergeToEntry"
                    ></v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>