<script setup lang="ts">

defineProps({
    height: Number
});
const jewelries = ref();

const serverPagination = ref({});
const customerMap = await useCustomer().map();
const headers = ref<any[]>([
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
const totalRecord = ref<Number>(0);
const onFetchData = async (filter: any) => {
    loading.value = true;
    const {records, pagination} = await useJewelry().list({...filter});
    jewelries.value = records;
    serverPagination.value = pagination;
    loading.value = false
    if (jewelries.value && jewelries.value.length) {
        totalRecord.value = jewelries.value.length
    }
}

</script>

<template>
    <v-data-table-virtual
        :headers="headers"
        :height="(height || $vuetify.display.height - 180)"
        :loading="loading"
        :items="jewelries"
        :items-length="serverPagination.totalRecord || 0"
        :items-per-page="serverPagination.limit || 50"
        :items-per-page-text="$t('itemsPerPageText')"
        fixed-header
    >
        <template #loading>
            <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
        </template>
        <!--    filter-->
        <template #top>
            <client-only>
                <JewelryFilterAvailable @search="onFetchData"/>
            </client-only>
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
            <MaterialChip v-bind="item"/>
            <br>
            <strong>{{ item.grade }} {{ item.size }}</strong>
        </template>
        <template #item.action="{item}">
            <slot name="action" :item="item"></slot>
        </template>
        <template #bottom>
            <v-divider></v-divider>
            <div class="pa-3 d-flex align-center">
                <v-spacer></v-spacer>
                {{ $t('totalRecord') }}:
                <v-chip label class="font-weight-bold px-4 text-indigo">
                    {{ totalRecord }}
                </v-chip>
            </div>
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>