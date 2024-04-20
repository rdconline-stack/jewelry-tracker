<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";
import type {Action} from "~/types/action";
import type {Header} from "~/types/type";
import {reasons} from "~/types/reason";

const filter = ref<any>({});
const serverPagination = ref<any>({});
const serverItems = ref<any>([]);
const loading = ref(false);
const itemsPerPage = ref(10);
const dialogReturn = ref(false);
const dialogCancelReturn = ref(false);
const dialogFrozen = ref(false);
const dialogUnfreeze = ref(false);
const selectedItem = ref<any>();
const headers: Header[] = [
    {
        title: 'Nº',
        align: 'center',
        sortable: false,
        key: 'index',
        maxWidth: '20'
    },
    {
        title: 'កាលបរិច្ឆេទ📅',
        align: 'center',
        key: 'createdAt',
        value: 'createdAt',
        sortable: true,
        width: 190
    },
    {
        title: 'ជាង',
        align: 'center',
        key: 'jewellerIds',
        sortable: false
    },
    {
        title: 'រូបភាព 4-View',
        align: 'center',
        key: 'photo',
        value: 'initPhotoUrl',
        sortable: false,
        width: 130,
    },
    {
        title: 'ពត៏មានគ្រឿង',
        align: 'start',
        key: 'code',
        sortable: false,
    },
    {
        title: 'Remark',
        align: 'start',
        key: 'remark',
        sortable: false,
    },
    {
        title: 'ទំហំ',
        align: 'start',
        key: 'size',
        sortable: false,
        width: 120,
    },
    {
        title: 'ទម្ងន់',
        align: 'start',
        key: 'weight',
        sortable: false,
        width: 200,
    },
    {
        title: 'រូបភាពរួច',
        align: 'center',
        key: 'photoFinished',
        value: 'finishPhotoUrl',
        sortable: false,
        width: 130,
    },
    {
        title: 'STATUS',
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
];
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
        title: 'ទទួលគ្រឿងពីជាង',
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
        title: 'លុបទទួលវិញ',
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
        title: $t('unfreeze'),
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
const onFilter = (event: any) => {
    if (event) {
        filter.value = event;
    }
    getFetchData();
}
const getFetchData = async () => {
    loading.value = true;
    const {records, pagination} = await useEntry().detailList({});
    serverItems.value = records;
    serverPagination.value = pagination;
    loading.value = false
}
const onPageChange = (event) => {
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
    if(res) {
        dialogFrozen.value = false;
    }
}
</script>

<template>
    <v-data-table-server
        fixed-header
        fixed-footer
        v-model:items-per-page="itemsPerPage"
        :height="$vuetify.display.height - 185"
        :headers="headers"
        :items="serverItems"
        :items-per-page="itemsPerPage"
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
        
        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        <template #item.status="{item}">
            <div v-if="!item.isFrozen">
                <v-chip
                    v-if="!item.isFinished"
                    append-icon="mdi-account-clock-outline"
                    color="warning"
                    text="នៅជាង"
                ></v-chip>
                <v-chip
                    v-if="item.isFinished"
                    append-icon="mdi-check-circle-outline"
                    color="success"
                    text="បានទទួល"
                ></v-chip>
            </div>
            <v-chip
                v-if="item.isFrozen"
                append-icon="mdi-snowflake"
                text="បានបង្កក"
                variant="flat"
                color="indigo-lighten-4"
            >
                បានបង្កក
            </v-chip>
        </template>
        <template #item.createdAt="{value}">
            <div class="text-caption">
                <strong>{{ useDateFormat(value, 'DD/MM/YYYY | hh:mm A').value }}</strong>
                <div class="text-body-2">
                    <span class="text-indigo">{{ $t(useDateFormat(value, 'ddd').value) }}</span>
                    {{ useTimeAgo(value).value }}
                </div>
            </div>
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
        <template #item.code="{item}">
            <div>
                <span class="font-weight-bold text-indigo-lighten-2">{{ item.code }}</span>
                <div>កញ្ចប់លេខ៖ <b>{{ item.entryNumber }}</b></div>
                <div>ប្រភេទ៖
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
        <template #item.size="{item}">
            <strong>{{ item.grade }}-</strong>{{ item.size }}
            <br>
            <UtilMaterialView
                :code="item.materialCode"
                :level="item.netLevel"
            />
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
                @close="args => {
            dialogReturn = false
          }"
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
            width="300"
            persistent
        >
            <UtilFreezeItem
                :title="`បង្កក់គ្រឿងលេខកូដ ${selectedItem.jewelryCode}`"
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
            v-model="dialogUnfreeze"
            persistent
            width="auto"
        >
            <UtilAskToDelete
                :text="`ដំណើរត្រលប់ ${selectedItem.jewelryCode}`"
                text-color="indigo"
                icon="mdi-snowflake-off"
                @confirm="onSubmitFrozenItem"
                @disprove="()=> {
            dialogUnfreeze = false;
          }"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>