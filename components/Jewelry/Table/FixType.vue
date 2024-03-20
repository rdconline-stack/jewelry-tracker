<script setup lang="ts">
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import type {Action} from "~/types/action";

const serverItems = ref<any>([])
const serverPagination: Ref<Pagination | {}> = ref({});
const filter = useState<any>('jewelryFilter');
const customerMap = await useCustomer().map();
const loading = ref(false);
const dialogFinish = ref(false)
const headers: Header[] = [
    {
        title: 'No',
        key: 'index',
        width: 20,
        sortable: false,
        align: 'start'
    },
    {
        title: 'រូបភាព📷',
        key: 'photo',
        value: 'photoUrls',
        width: 120,
        sortable: false,
        align: 'center'
    },
    {
        title: 'កូដ',
        key: 'code',
        sortable: true,
        align: 'start'
    },
    {
        title: 'អតិថិជន',
        key: 'customer',
        value: 'customerId',
        sortable: false,
        align: 'center'
    },
    {
        title: 'បង្កើត',
        key: 'createdAt',
        sortable: false,
        align: 'center',
    },
    {
        title: 'ទម្ងន់ដើម',
        key: 'weightInit',
        sortable: false,
        align: 'start'
    },
    {
        title: 'ទម្ងន់ចុងក្រោយ',
        key: 'weightUpdate',
        sortable: false,
        align: 'end'
    },
    {
        title: ' Lock',
        key: 'isLocked',
        sortable: false,
        align: 'center',
        width: 60
    },
    {
        title: 'កំណត់ចំណាំ',
        key: 'notes',
        sortable: false,
        align: 'center',
    },
    {
        title: '...',
        key: 'action',
        maxWidth: '20',
        sortable: false,
        align: 'end'
    }
];
const actions: Ref<Action[]> = ref([
    {
        title: 'បញ្ជប់',
        icon: 'mdi-check',
        onChange(item: any) {
            dialogFinish.value = true;
        }
    }
])
const fetchData = async () => {
    loading.value = true;
    const {records, pagination} = await useJewelry().list({...filter.value});
    serverItems.value = records;
    serverPagination.value = pagination;
    loading.value = false;
}

watchEffect(() => {
    if (filter.value) {
        fetchData();
    }
    console.log(filter.value)
})
defineExpose({
    fetchData
})
</script>

<template>
    <v-data-table-server
        :headers="headers"
        :items="serverItems"
        :height="$vuetify.display.height - 180"
        :loading="loading"
        fixed-header
        fixed-footer
        :items-length="serverPagination.totalRecord || 0"
        :items-per-page="serverPagination.limit || 25"
        :items-per-page-text="$t('itemsPerPageText')"
    >
        <template #footer.prepend>
            <v-divider></v-divider>
        </template>
        
        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        
        <template #item.photo="{value, item}">
            <v-tooltip
                :disabled="!item.description"
                :text="item.description"
            >
                <template v-slot:activator="{ props }">
                    <div
                        v-bind="props"
                    >
                        <UtilImage
                            :src="value"
                            :width="110"
                            :cover="true"
                            :dialog="true"
                        />
                    </div>
                </template>
            </v-tooltip>
        </template>
        <template #item.code="{item}">
            <div
                class="d-flex flex-column"
            >
                <v-badge
                    offset-y="12"
                    inline
                    :content="item.referenceManufacturingId ? 'ផលិត' : 'ជួសជុល'"
                    :color="item.referenceManufacturingId ? 'indigo' : 'orange'"
                >
                    <div class="font-weight-bold">{{ item.code }}</div>
                </v-badge>
                <div v-if="item.grade || item.size">
                    {{ item.grade }}-{{ item.size }}
                </div>
                <UtilMaterialView
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
            </div>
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
        <template #item.createdAt="{value}">
            <div class="d-flex justify-center">
                <UtilDateView
                    :date="value"
                    format="DD/MM/YYYY hh:mm"
                />
            </div>
        </template>
        <template #item.weightInit="{value}">
            <div class="font-weight-bold text-subtitle-2">{{ value }}</div>
        </template>
        
        <template #item.weightUpdate="{value}">
            <div class="font-weight-bold text-subtitle-2 text-indigo">{{ value || '?' }}</div>
        </template>
        <template #item.isLocked="{value}">
            <v-icon v-if="value">
                mdi-lock
            </v-icon>
        </template>
        <template #item.notes="{value}">
            <div class="d-flex justify-center" v-if="value">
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