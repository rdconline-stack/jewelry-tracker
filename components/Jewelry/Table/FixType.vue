<script setup lang="ts">
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import type {Action} from "~/types/action";

const serverItems = ref<any[]>([])
const serverPagination = ref<Pagination | any>();
const serverLimit = ref<number>(0);
const serverTotalRecord = ref<number>(0);
const serverSummary = ref<any>({});
const filter = useState<any>('jewelryFilter');
const customerMap = await useCustomer().map();
const loading = ref(false);
const dialogFinish = ref(false)
const headers: Header[] = [
    {
        title: $t('index'),
        key: 'index',
        width: 20,
        sortable: false,
        align: 'start'
    },
    {
        title: $t('type'),
        key: 'type',
        value: 'isManufacturing',
        sortable: true,
        align: 'start'
    },
    {
        title: $t('jewelryInfo'),
        key: 'jewelryInfo',
        sortable: true,
        align: 'start'
    },
    {
        title: $t('customer'),
        key: 'customer',
        value: 'customerId',
        sortable: false,
        align: 'center'
    },
    {
        title: $t('createdAt'),
        key: 'createdAt',
        sortable: false,
        align: 'center',
    },
    {
        title: $t('createdBy'),
        key: 'createdByProfile',
        sortable: false,
        align: 'center',
    },
    {
        title: $t('weightUpdate'),
        key: 'weightUpdate',
        sortable: false,
        align: 'end'
    },
    
    {
        title: $t('remark'),
        key: 'notes',
        sortable: false,
        align: 'end',
    },
    {
        title: $t('action'),
        key: 'action',
        maxWidth: '50',
        sortable: false,
        align: 'end'
    }
];
const actions = ref<Action[]>([
    {
        title: 'បញ្ជប់',
        icon: 'mdi-check',
        onChange(item: any) {
            dialogFinish.value = true;
        }
    }
]);
const fetchData = async () => {
    loading.value = true;
    const {records, pagination, summary} = await useJewelry().list({...filter.value});
    if (records) {
        serverItems.value = records || [];
    }
    if (pagination) {
        serverPagination.value = pagination;
        serverLimit.value = serverPagination.value.limit;
        serverTotalRecord.value = serverPagination.value.totalRecord;
    }
    if (summary) {
        serverSummary.value = summary;
    }
    loading.value = false;
}
const handlerPagination = (event: any) => {
  filter.value = useUtil().handlePageChange(event, filter.value);
  fetchData();
}
onMounted(() => {
    watchEffect(() => {
        if (filter.value) {
            fetchData();
        }
    })
})
defineExpose({
    fetchData
})
</script>

<template>
    <v-data-table-server
        v-model:items-per-page="serverLimit"
        :headers="headers"
        :items="serverItems"
        :height="$vuetify.display.height - 185"
        :loading="loading"
        :itemsLength="serverTotalRecord"
        :itemPerPage="serverLimit"
        :itemsPerPageText="$t('itemsPerPageText')"
        @update:itemsPerPage="handlerPagination({limit: $event})"
        @update:page="handlerPagination({page: $event})"
        @update:sortBy="handlerPagination({sortBy: $event})"
        hover
        fixed-header
        fixed-footer
    >
        <template #loading>
            <v-skeleton-loader
                type="table-row@2"
            ></v-skeleton-loader>
        </template>
        <template #no-data>
            <UtilEmpty
                :title="$t('noData')"
            />
        </template>
        <template #item.type="{value}">
            <v-chip
                variant="flat"
                color="success"
                append-icon="mdi-hexagram"
                label
                size="small"
                v-if="!value"
                :text="$t('fix')"
            ></v-chip>
            <v-chip
                variant="flat"
                color="primary"
                append-icon="mdi-folder-alert"
                label
                size="small"
                v-if="value"
            >
                {{$t('manufacturing')}}
            </v-chip>
        
        </template>
        
        <template #item.index="{item}">
            {{ item.index }}.
        </template>
        
        
        <template #item.jewelryInfo="{item}">
            <v-badge
                rounded
                color="error"
                icon="mdi-lock"
                v-model="item.isLocked"
            >
                
                <UtilJewelryInformation
                    :item="item"
                    :width="320"
                />
            </v-badge>
        </template>
        <template #item.customer="{value}">
            <div class="d-flex align-center justify-center">
                <UtilCustomer
                    v-if="value"
                    :avatar-url="customerMap[value]?.avatarUrl"
                    :group="customerMap[value]?.group"
                    :name="customerMap[value]?.name"
                    :phone="customerMap[value]?.phone"
                    :width="200"
                />
            </div>
        </template>
        <template #item.createdByProfile="{value, item}">
            <UtilUser
                v-if="item.createdBy"
                :avatar-url="value.coverbackground"
                :first-name="value.firstname"
                :last-name="value.lastname"
            />
        </template>
        <template #item.createdAt="{value}">
            <div class="d-flex justify-center">
                <UtilDateView
                    class="text-body-2"
                    :date="value"
                    format="DD/MM/YYYY hh:mm"
                    :show-day="true"
                />
            </div>
        </template>
        <template #item.weightInit="{value}">
            <div class="font-weight-bold text-subtitle-2">{{ value }}</div>
        </template>
        
        <template #item.weightUpdate="{value}">
            <div class="font-weight-bold text-subtitle-2 text-indigo">{{ value || '?' }}</div>
        </template>
        <template #item.notes="{value}">
            <div class="d-flex justify-end" v-if="value">
                <UtilNoteView
                    :width="145"
                    :note="value[0]"
                />
            </div>
        </template>
        <template #item.action="{item}">
            <UtilActions
                :item="item"
                :lists="actions"
            />
        </template>
    </v-data-table-server>
</template>

<style scoped>

</style>