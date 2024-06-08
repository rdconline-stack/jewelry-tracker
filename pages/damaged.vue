<script setup lang="ts">
import type {Header, Jewelry, Util, Weight} from '~/types/type'
import {useDebounceFn} from "@vueuse/core";
import type {Pagination} from "~/types/pagination";

const filter = ref<any>({
    status: null,
    isComplement: true,
    isFinished: false,
    search: null
})
type WeightType = Pick<Weight, 'weightInit'>;
type ItemType = Omit<Jewelry & Util & WeightType, 'jewellerIds' | 'categoryId' | 'isManufacturing'>;
const loading = ref(false);
const overlay = ref(false);
const loadingMerge = ref(false);
const dialog = ref(false);
const selectedItem = ref<{item: ItemType, entry: any, parentItem: any}>();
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
const serverItems = ref<ItemType[]>([]);
const serverPagination = ref<Partial<Pagination>>({})
const fetchData = async () => {
    loading.value = true;
    const res = await useJewelry().list(filter.value);
    serverItems.value = res.records;
    serverPagination.value = res.pagination;
    loading.value = false;
}
const updatePerPage = (event: any) => {
    console.log('update per page', event);
}
const openMergeToEntry = async (item: ItemType) => {
    overlay.value = true;
    const entry = await useEntry().findById({entryId: item.entryId});
    const details = await useEntry().detail({entryId: item.entryId});
    const parentItem = details.find(dt => dt.jewelryCode === item.parentCode);
    overlay.value = false;
    selectedItem.value = {
        item: item,
        entry,
        parentItem
    };
    dialog.value = true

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
            :items="serverItems || []"
            :items-length="serverPagination?.totalRecord || 0"
            :height="$vuetify.display.height - 176"
            :items-per-page="serverPagination?.limit || 25"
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
                    <LogicEntryCategory
                        v-if="item.entryCategoryId"
                        :id="parseInt(item.entryCategoryId)"
                        #="{icon,color,title}"
                    >
                        <v-chip
                            size="small"
                            label
                            variant="flat"
                            :text="title"
                            :color="color"
                            :prepend-icon="icon"
                        />
                    </LogicEntryCategory>
                    <div>{{ item.entryNumber ?? $t('noData') }}</div>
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
                <div v-if="item.productionStep === 'MERGED'">
                    <v-btn
                        disabled
                        :text="$t('checked')"
                        color="success"
                        append-icon="mdi-checkbox-marked-circle-outline"
                    />
                </div>
                <div v-else-if="item.entryId">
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
    <v-overlay
        :model-value="overlay"
        class="align-center justify-center"
    >
        <v-progress-circular
            color="primary"
            size="64"
            indeterminate
        ></v-progress-circular>
    </v-overlay>
    <div>
        <v-dialog
            v-model="dialog"
            persistent
            width="auto"
        >
            <v-card
            >
                <v-card-title class="text-body-2">
                    {{ $t('merge') }}?
                    <LogicEntryCategory :id="selectedItem?.entry?.categoryId" #="{icon,color,title}">
                        <v-chip
                            label
                            variant="flat"
                            :text="title"
                            :color="color"
                            :prepend-icon="icon"
                        />
                    </LogicEntryCategory>
                    <span>{{ selectedItem?.item.entryNumber }}</span>
                </v-card-title>
                <v-divider></v-divider>
                <div class="d-flex flex-row pa-2 align-center ga-5">
                    <div class="d-flex justify-center py-1">
                        <UtilJewelryInformation
                            :elevation="1"
                            :width="320"
                            :item="selectedItem?.item || {}"
                        />
                    </div>
                    <div class="d-flex flex-column align-center">
                        <div>{{ $t('merge') }}</div>
                        <v-icon size="large">mdi-arrow-expand-right</v-icon>
                    </div>
                    <v-sheet border class="d-flex flex-column align-baseline ga-1 pa-2">
                        <div >{{selectedItem?.parentItem?.jewelryCode}}</div>
                    </v-sheet>
                </div>
                <div class="d-flex flex-row pa-2 align-center ga-5">
                    <div class="d-flex justify-center py-1">
                        <EntryWeight
                            :init="selectedItem?.entry?.weightInit"
                            :complement="selectedItem?.entry?.weightComplement || 0"
                            :spare="selectedItem?.entry?.weightSpare"
                            :jeweller="selectedItem?.entry?.weightJeweller"
                        />
                    </div>
                    <div class="d-flex flex-column align-center">
                        <div>{{ $t('merge') }}</div>
                        <v-icon size="large">mdi-arrow-expand-right</v-icon>
                    </div>
                    <v-sheet border class="d-flex flex-column align-baseline ga-1 pa-2">
                        <EntryWeight
                            :init="selectedItem?.entry?.weightInit + selectedItem?.item?.initWeight"
                            :complement="((selectedItem?.entry?.weightComplement || 0) + selectedItem?.item?.initWeight)"
                            :spare="(selectedItem?.entry?.weightSpare + selectedItem?.item?.initWeight)"
                            :jeweller="selectedItem?.entry?.weightJeweller"
                        />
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