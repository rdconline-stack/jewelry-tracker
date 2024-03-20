<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";

defineProps({
    height: Number
});
const jewelries = ref();

const serverPagination = ref({});
const customerMap = await useCustomer().map();
const headers = ref([
    {title: 'Nº', align: 'start', key: 'index', sortable: false},
    {title: 'ប្រភេទ', align: 'start', key: 'type', sortable: true},
    {title: 'កាលបរិច្ឆេទ', align: 'start', key: 'createdAt', sortable: true},
    {title: 'ពត៌មានគ្រឿង', align: 'start', key: 'code'},
    {title: 'រូបភាព', align: 'center', key: 'photo', sortable: false},
    {title: 'ទម្ងន់ដើម', align: 'center', key: 'weight'},
    {title: 'ទំហំ & ទឹក', align: 'start', key: 'size'},
    {title: '', align: 'end', key: 'action', sortable: false},
]);

const loading = ref(false);
const onFetchData = async (filter: any) => {
    loading.value = true;
    const {records, pagination} = await useJewelry().list({...filter});
    jewelries.value = records;
    serverPagination.value = pagination;
    loading.value = false
}

</script>

<template>
    <v-data-table-server
        :headers="headers"
        :height="(height || $vuetify.display.height - 185)"
        :loading="loading"
        :items="jewelries"
        :items-length="serverPagination.totalRecord || 0"
        :items-per-page="serverPagination.limit || 25"
        :items-per-page-text="$t('itemsPerPageText')"
        fixed-header
    >
        <!--    filter-->
        <template #top>
            <JewelryFilterAvailable class="my-3" @search="onFetchData"/>
            <v-divider></v-divider>
        </template>
        <!--    no data-->
        <template #no-data>
            <span class="text-indigo">{{ $t('noData') }}</span>
        </template>
        <!--    data-->
        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        <template #item.type="{item}">
            <v-badge
                :model-value="item.isLocked"
                icon="mdi-lock"
            >
                
                <v-chip
                    label
                    class="font-weight-bold"
                    :color="item.referenceManufacturingId ? 'orange' : 'indigo'"
                >
                    {{ item.referenceManufacturingId ? $t('manufacturing') : $t('repairing') }}
                </v-chip>
            </v-badge>
        </template>
        <template #item.createdAt="{value}">
            <UtilDateView
                :date="value"
                format="DD/MMM/YYYY"
                />
        </template>
        <template #item.code="{item}">
            <strong>{{ item.code }}</strong>
            <br>
            <span>{{ customerMap[item.customerId]?.group }} - {{ customerMap[item.customerId]?.name }}</span>
        </template>
        <template #item.photo="{item}">
            <div class="d-flex flex-row justify-center my-1">
                <UtilPhotos
                    :src="(item.photoUrls || '').split(';')"
                    :height="80"
                    :width="130"
                />
            </div>
        </template>
        <template #item.weight="{item}">
            <strong class="text-indigo">{{ item.weightInit }}</strong>
        </template>
        <template #item.size="{item}">
            <ChipMaterial v-bind="item"/>
            <br>
            <strong>{{ item.grade }} {{ item.size }}</strong>
        </template>
        <template #item.action="{item}">
            <slot name="action" :item="item"></slot>
        </template>
        <template #footer.prepend>
            <v-divider></v-divider>
        </template>
    </v-data-table-server>
</template>

<style scoped>

</style>