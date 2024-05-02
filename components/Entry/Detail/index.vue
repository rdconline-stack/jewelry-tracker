<script setup lang="ts">

import type {Action} from "~/types/action";
import type {Header} from "~/types/type";
import {reasons} from "~/types/reason";

const itemsPerPage = ref(25);
const filter = ref<any>({});
const serverPagination = ref<any>({});
const serverItems = ref<any[]>();
const serverSummary = ref<any>({});
const loading = ref(false);
const dialogReturn = ref(false);
const dialogCancelReturn = ref(false);
const dialogFrozen = ref(false);
const dialogNotes = ref(false);
const dialogUnfreeze = ref(false);
const selectedItem = ref<any>();
const categoryMapById = await useEntryCategory().map();
const freezeReason = reasons;
const otherReasonValue = ref(null);
const submitFrozenItem = ref<any>({
    id: null,
    entryId: null,
    jewelryId: null,
    isFrozen: false,
    note: {
        reason: null,
        reasonIndex: null
    }
})
const actions: Action[] = [
    {
        title: $t('entryDetailNotes'),
        icon: 'mdi-note-search-outline',
        enableState: 'id',
        onChange(item: any) {
            dialogNotes.value = true;
            selectedItem.value = item;
        }
    },
    {
        title: $t('returnJewelryFromJeweller'),
        icon: 'mdi-arrow-down-box',
        coverState: 'isFinished',
        showState: '',
        enableState: '',
        disableState: 'isFrozen',
        onChange(item: any) {
            dialogReturn.value = true;
            selectedItem.value = item;
        }
    },
    {
        title: $t('cancelReturnFromJeweller'),
        icon: 'mdi-undo',
        showState: 'isFinished',
        coverState: '',
        enableState: '',
        disableState: 'isFrozen',
        onChange(item: any) {
            dialogCancelReturn.value = true;
            selectedItem.value = item;
        }
    },
    {
        title: $t('freeze'),
        icon: 'mdi-snowflake',
        showState: '',
        coverState: 'isFrozen',
        enableState: '',
        disableState: 'isFrozen',
        onChange(item: any) {
            dialogFrozen.value = true;
            submitFrozenItem.value.isFrozen = true;
            selectedItem.value = item;
        }
    },
    {
        title: $t('unFreeze'),
        icon: 'mdi-snowflake-off',
        showState: 'isFrozen',
        enableState: 'isFrozen',
        onChange(item: any) {
            dialogUnfreeze.value = true;
            selectedItem.value = item
            submitFrozenItem.value.isFrozen = false;
        }
    }
]
const headers = ref<Header[]>([
    {
        title: $t('index'),
        align: 'start',
        sortable: false,
        key: 'index',
        width: 20
    },
    {
        title: $t('updatedAt'),
        align: 'start',
        key: 'updatedAt',
        sortable: true,
    },
    {
        title: $t('jeweller'),
        align: 'end',
        key: 'jewellerIds',
        sortable: true
    },
    {
        title: $t('photo'),
        align: 'center',
        key: 'photo',
        value: 'photoUrls',
        sortable: false,
        width: 130,
    },
    {
        title: $t('entryInformation'),
        align: 'start',
        key: 'entryInfo',
        sortable: false,
    },
    {
        title: $t('remark'),
        align: 'start',
        key: 'remark',
        sortable: false,
    },
    {
        title: $t('jewelryInfo'),
        align: 'start',
        key: 'jewelryInfo',
        sortable: false,
    },
    {
        title: $t('weight'),
        align: 'start',
        key: 'weight',
        sortable: false,
        width: 200,
    },
    {
        title: $t('status'),
        align: 'end',
        key: 'status',
        value: 'isFinished',
        sortable: true,
        width: 70
    },
    {
        title: '...',
        align: 'end',
        key: 'action',
        sortable: false,
        width: 40
    },
]);
const onFilter = (event: any) => {
    if (event) {
        filter.value = event;
        switch (filter.value.status) {
            case "finished": {
                filter.value.isFrozen = null
                filter.value.isFinished = true;
                break;
            }
            case"inProgress": {
                filter.value.isFinished = null;
                filter.value.isFrozen = null;
                break;
            }
            case"froze": {
                filter.value.isFrozen = true;
                filter.value.isFinished = null;
                break;
            }
            default: {
                filter.value.isFrozen = null;
                filter.value.isFinished = null;
            }
        }
        console.log('filter', filter.value);
    }
    getFetchData();
}
const getFetchData = async () => {
    loading.value = true;
    const {records, pagination, summary} = await useEntry().detailList(filter.value || {});
    if (records) {
        serverItems.value = records || [];
    }
    if (pagination) {
        serverPagination.value = pagination;
    }
    if (summary) {
        serverSummary.value = summary;
    }
    loading.value = false
}
const onPageChange = (event: any) => {
    const pagination = useUtil().handlePageChange(event, filter.value);
    filter.value = {
        ...filter.value,
        ...pagination
    };
    getFetchData();
}

const onSubmitFrozenItem = async () => {
    submitFrozenItem.value.id = selectedItem.value.id;
    submitFrozenItem.value.entryId = selectedItem.value.entryId;
    submitFrozenItem.value.jewelryId = selectedItem.value.jewelryId;
    if (submitFrozenItem.value.note.reasonIndex < freezeReason.length - 1) {
        submitFrozenItem.value.note.reason = freezeReason[submitFrozenItem.value.note.reasonIndex];
    } else {
        submitFrozenItem.value.note.reason = otherReasonValue.value;
    }
    const res = await useEntry().toggleFreezeDetail(submitFrozenItem.value);
    if (res) {
        dialogFrozen.value = false;
        dialogUnfreeze.value = false;
        await getFetchData();
    }
}
const onCloseDialogReturn = (event: any) => {
    if (event) {
        getFetchData();
    }
    dialogReturn.value = false;
    
}

</script>

<template>
    <v-data-table-server
        fixed-header
        fixed-footer
        :height="$vuetify.display.height - 185"
        :headers="headers"
        :items="serverItems"
        :itemsPerPage="itemsPerPage"
        :items-length="serverPagination.totalRecord || 0"
        @update:itemsPerPage="onPageChange({limit: $event})"
        @update:page="onPageChange({page: $event})"
        @update:sortBy="onPageChange({sortBy: $event})"
        :loading="loading"
        item-value="id"
        hover
    >
        <template #top>
            <EntryDetailFilter
                @filter="onFilter"
            />
            <v-divider></v-divider>
        </template>
        <template #loading>
            <v-skeleton-loader
                type="table-row@3"
            ></v-skeleton-loader>
        </template>
        
        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        <template #item.status="{item}">
            <div v-if="!item.isFrozen">
                <v-chip
                    size="small"
                    class="font-weight-bold"
                    v-if="!item.isFinished"
                    append-icon="mdi-account-clock-outline"
                    variant="outlined"
                    color="warning"
                    label
                    :text="$t('progress')"
                ></v-chip>
                <v-chip
                    size="small"
                    class="font-weight-bold"
                    v-if="item.isFinished"
                    append-icon="mdi-check-circle-outline"
                    variant="outlined"
                    label
                    color="success"
                    :text="$t('finished')"
                ></v-chip>
            </div>
            <v-chip
                size="small"
                class="font-weight-bold"
                v-if="item.isFrozen"
                append-icon="mdi-snowflake"
                :text="$t('froze')"
                label
                variant="outlined"
                color="indigo-lighten-4"
            >
            
            </v-chip>
        </template>
        <template #item.updatedAt="{value}">
            <UtilDateView
                v-if="value"
                :date="value"
                format="DD/MM/YYYY hh:mm a"
                :show-day="true"
            />
        </template>
        <template #item.jewellerIds={item}>
            <div class="d-flex justify-end" v-if="item.jewellerIds && item.jewellerIds.length">
                <LabelStaff
                    :staffs="item.jewellerIds"
                />
            </div>
        </template>
        <template #item.photo="{value}">
            <UtilImage
                :width="120"
                :height="80"
                :src="value"
                :cover="true"
                :dialog="true"
            />
        </template>
        <template #item.entryInfo="{item}">
            <div>
                <div>{{ $t('entryNumber') }}៖ <b>{{ item.entryNumber }}</b></div>
                <div>{{ $t('entryType') }}៖
                    <v-chip
                        size="small"
                        :prepend-icon="categoryMapById[item.entryCategoryId]?.icon"
                        :text="categoryMapById[item.entryCategoryId]?.title"
                        :color="categoryMapById[item.entryCategoryId]?.color"
                    ></v-chip>
                </div>
            </div>
        </template>
        <template #item.remark="{value}">
            <UtilNoteView
                :note="value"
                :width="120"
            />
        </template>
        <template #item.jewelryInfo="{item}">
            <div class="d-flex flex-column">
                <v-badge
                    icon="mdi-lock"
                    color="error"
                    inline
                    v-model="item.isFrozen"
                >
                    <div class="font-weight-bold text-indigo">{{ item.jewelryCode }}</div>
                </v-badge>
                <UtilMaterialView
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
            </div>
        </template>
        <template #item.weight="{item}">
            <EntryWeight
                :init="item.weightInit"
                :jeweller="item.weightJeweller"
                :update="item.weightUpdate || item.weightInit"
                :spare="item.weightSpare"
                :is-balance="(item.weightInit == (item.weightJeweller + item.weightSpare))"
            />
        </template>
        <template #item.photoFinished="{value}">
            <div v-if="value" class="d-flex align-center">
                <UtilImage
                    :width="120"
                    :height="80"
                    :src="value"
                    :cover="true"
                    :dialog="true"
                />
            </div>
        </template>
        <template #item.action="{item}">
            <div class="d-flex align-end">
                <UtilActions
                    :lists="actions"
                    :item="item"
                />
            </div>
        </template>
        <template #no-data>
            <div class="font-weight-bold text-error">
                {{ $t('noData') }} (
                <v-icon>mdi-help</v-icon>
                )
            </div>
        </template>
        <template #footer.prepend>
            <v-divider></v-divider>
            <div class="pa-2">
            </div>
        </template>
    </v-data-table-server>
    <div>
        <v-dialog
            v-model="dialogReturn"
            width="auto"
            persistent
        >
            <EntryReturn
                :item="selectedItem"
                @close="onCloseDialogReturn"
            />
        </v-dialog>
        <v-dialog
            v-model="dialogCancelReturn"
            persistent
            width="auto"
        >
            <UtilAskToDelete
                :text="`លុបទទួលគ្រឿងទម្ងន់ទទួល ០! (${selectedItem.jewelryCode})`"
                type="warning"
                icon="mdi-undo"
                @disprove="()=>{
                    dialogCancelReturn = false;
                }"
                @confirm="()=> {
                    dialogCancelReturn= false
                }"
            />
        </v-dialog>
        <v-dialog
            v-model="dialogFrozen"
            width="auto"
            persistent
        >
            <UtilFreezeItem
                :title=" $t('freezeJewelryCode')+`${selectedItem.jewelryCode}` + ' ?'"
                @confirm="onSubmitFrozenItem"
                @disprove="()=> {
                    dialogFrozen = false
                }"
            >
                <template #body>
                    <v-list
                        class="ma-0 pa-0"
                        @update:selected="value => {
                             submitFrozenItem.note.reasonIndex = value[0];
                        }"
                    >
                        <template v-for="(reason, i) in freezeReason">
                            <v-list-item :value="i">
                                <template v-slot:prepend="{ isActive }">
                                    <v-list-item-action start>
                                        <v-checkbox-btn :model-value="isActive"></v-checkbox-btn>
                                    </v-list-item-action>
                                    <v-list-item-action end>
                                        {{ reason }}
                                    </v-list-item-action>
                                </template>
                            </v-list-item>
                            <v-divider></v-divider>
                        </template>
                        <v-list-item class="pa-2">
                            <v-textarea
                                rows="2"
                                variant="outlined"
                                density="comfortable"
                                hide-details
                                :disabled="submitFrozenItem.note.reasonIndex < freezeReason.length -1"
                                v-model="otherReasonValue"
                                placeholder="ផ្សេងៗ"
                            ></v-textarea>
                        </v-list-item>
                    </v-list>
                </template>
            </UtilFreezeItem>
        </v-dialog>
        <v-dialog
            v-if="dialogUnfreeze"
            v-model="dialogUnfreeze"
            persistent
            width="auto"
        >
            <UtilAskToDelete
                :text="$t('unFreezeJewelryCode') + ` ${selectedItem.jewelryCode}` + ' ?'"
                text-color="indigo"
                icon="mdi-snowflake-off"
                @confirm="onSubmitFrozenItem"
                @disprove="()=> {
                    dialogUnfreeze = false;
                }"
            />
        </v-dialog>
        <v-dialog
            v-if="dialogNotes"
            v-model="dialogNotes"
            persistent
            width="auto"
        >
            <EntryDetailNotes
                :title="$t('entryDetailNotes')"
                :item="selectedItem"
                @close="dialogNotes=false"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>