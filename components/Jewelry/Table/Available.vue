<script setup lang="ts">

import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";

defineProps({
    height: Number
});
const jewelries = ref<any[]>([]);
const currentFilter = ref<any>({
    page: 1,
    limit: 10,
    isFinished: false
});

const serverPagination = ref<Pagination | any>({});
const headers: Header[] = [
    {title: $t('index'), align: 'center', key: 'index', sortable: false, width: 20},
    {title: $t('type'), align: 'start', key: 'type', sortable: true},
    {title: $t('updatedAt'), align: 'start', key: 'createdAt', sortable: true},
    {title: $t('jewelryInfo'), align: 'start', key: 'code'},
    {title: $t('photo'), align: 'center', key: 'photo', sortable: false},
    {title: $t('weightInit'), align: 'center', key: 'weight', value: 'initWeight'},
    {title: `${$t('size')} & ${$t('material')}`, align: 'start', key: 'size'},
    {title: '', align: 'end', key: 'action', sortable: false}
]

const loading = ref(false);
const totalRecord = ref<Number>(0);
const onFetchData = async (filter: any) => {
    loading.value = true;
    currentFilter.value = {...currentFilter.value, ...filter};
    const {records, pagination} = await useJewelry().list({...currentFilter.value});
    jewelries.value = records;
    serverPagination.value = pagination;
    loading.value = false
    if (jewelries.value && jewelries.value.length) {
        totalRecord.value = pagination.totalRecord
    }
}
const handlePagination = (event: any) => {
    const filter = useUtil().handlePageChange(event, currentFilter.value);
    onFetchData(filter);
}
defineExpose({
    onFetchData
})
onMounted(() => {
    useCustomer().list();
})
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
        @update:itemsPerPage="handlePagination({limit: $event})"
        @update:page="handlePagination({page: $event})"
        @update:sortBy="handlePagination({sortBy: $event})"
        fixed-header
        hover
        item-value="id"
    >
        <template #loading>
            <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
        </template>
        <!--    filter-->
        <template #top>
            <client-only>
                <JewelryFilterAvailable :loading="loading" @search="onFetchData"/>
            </client-only>
            <v-divider></v-divider>
        </template>
        <!--    no data-->
        <template #no-data>
            <UtilEmpty
                :title="$t('noData')"
            />
        </template>
        <!--    data-->
        <template #item.type="{item}">
            <v-badge
                :model-value="item.isLocked"
                icon="mdi-lock"
            >

                <v-chip
                    label
                    class="font-weight-bold"
                    :color="item.isManufacturing ? 'orange' : 'indigo'"
                >
                    {{ item.isManufacturing ? $t('manufacturing') : $t('repairing') }}
                </v-chip>
                {{item.manufacturerData}}
            </v-badge>
        </template>
        <template #item.createdAt="{value}">
            <UtilDateView
                :date="value"
                format="DD/MM/YYYY hh:mm A"
                :show-day="true"
            />
        </template>
        <template #item.code="{item}">
            <div class="d-flex flex-column ga-1">
                <strong>{{ item.code }}</strong>
                <LogicCustomer
                    :id="item.customerId"
                    #="{group, customerName, color}"
                >
                    <span><strong :class="`text-${color}`">{{ group }} </strong> - {{ customerName }}</span>
                </LogicCustomer>
            </div>
        </template>
        <template #item.photo="{item}">
            <div class="d-flex flex-row justify-center my-1">
                <UtilPhotos
                    :src="`${(item.samplePhotos || []).join(';')};${item.avatarUrl}`"
                    :height="80"
                    :width="130"
                />
            </div>
        </template>
        <template #item.weight="{item, value}">
            <strong class="text-indigo">ដើម៖ {{ value }}</strong><br>
            <strong class="text-indigo">បច្ចុប្បន្ន៖ {{ item.updatedWeight }}</strong><br>
            <strong class="text-indigo">សំបក៖ {{ item.netWeight }}</strong>
        </template>
        <template #item.size="{item}">
            <div class="d-flex flex-column align-center">
                <UtilMaterialView
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
                <strong>{{ item.grade }} - {{ item.size }}</strong>
            </div>
        </template>
        <template #item.action="{item}">
            <slot name="action" :item="item"></slot>
        </template>
    </v-data-table-server>
</template>

<style scoped>

</style>