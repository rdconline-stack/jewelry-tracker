<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";
const jewelries = ref();
const serverFilter = ref({
    isManufacturing: null,
    search: null,
    materialCode: null,
    netLevel: null,
    customerGroup: null,
    isFinished: false
});
const serverPagination = ref({});
const customerMap = await useCustomer().map();
const submitData = inject<any>('submitEntry');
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
const onFetchData = async () => {
    console.log('calling')
    loading.value = true;
    const {records, pagination} = await useJewelry().list({...serverFilter.value});
    jewelries.value = records;
    serverPagination.value = pagination;
    loading.value = false
}

const jewelryTypeFrom = ref([
    {value: false, title: 'គ្រឿងជួសជុល'},
    {value: true, title: 'គ្រឿងផលិត'}
])

const onSearch = (event: any) => {
    console.log(event.target)
    onFetchData();
};

</script>

<template>
    <v-data-table-server
            :headers="headers"
            :height="$vuetify.display.height-130"
            :loading="loading"
            :items="jewelries"
            :items-length="serverPagination.totalRecord || 0"
            :items-per-page="serverPagination.limit || 25"
            :items-per-page-text="$text('itemsPerPageText')"
            fixed-header
    >
        <!--    filter-->
        <template #top>
            <v-sheet class="d-flex flex-row align-center pa-2">
                <v-sheet width="220" class="mr-2">
                    <v-select
                            variant="outlined"
                            :label="$text('jewelryType')"
                            chips
                            hide-details
                            density="compact"
                            :items="jewelryTypeFrom"
                            item-title="title"
                            item-value="value"
                            v-model="serverFilter.isManufacturing"
                            class="text-caption font-weight-bold"
                    >

                    </v-select>
                </v-sheet>
                <v-sheet width="300" class="mr-2">
                    <v-text-field
                            variant="outlined"
                            label="Search"
                            placeholder="Code,....."
                            hide-details
                            density="compact"
                            clearable=""
                            v-model="serverFilter.search"
                    >

                    </v-text-field>
                </v-sheet>
                <v-btn
                        variant="flat"
                        icon="mdi-magnify"
                        :loading="loading"
                        @click.exact="onSearch"
                >
                </v-btn>
                <v-spacer></v-spacer>
                <div>សរុបចំនួន៖ &nbsp; <b class="text-body-1 font-weight-bold text-indigo">{{ 10 }}</b></div>
            </v-sheet>
            <v-divider></v-divider>
        </template>
        <!--    no data-->
        <template #no-data>
            <span class="text-warning">NO DATA!</span>
        </template>
        <!--    data-->
        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        <template #item.type="{item}">
            <v-chip
                    class="font-weight-bold"
                    :color="item.referenceManufacturingId ? 'orange' : 'indigo'"
            >
                {{ item.referenceManufacturingId ? 'ផលិត' : 'ជួសជុល' }}
            </v-chip>
        </template>
        <template #item.createdAt="{value}">
            <div class="text-caption">{{ useDateFormat((value), 'DD/MMM/YYYY').value }}</div>
            <span class="font-weight-bold">{{ useTimeAgo(value).value }}</span>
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
            <ChipMaterial v-bind="item" />
            <br>
            <strong>{{ item.grade }} {{ item.size }}</strong>
        </template>
        <template #item.action="{item}">
            <slot name="action" :item="item"></slot>
        </template>
    </v-data-table-server>
</template>

<style scoped>

</style>