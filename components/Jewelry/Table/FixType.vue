<script setup lang="ts">
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import type {Action} from "~/types/action";

const emit = defineEmits(['edit']);
const filter = inject<any>('filter')
const serverItems = ref<any[]>([])
const serverPagination = ref<Pagination | any>();
const serverLimit = ref<number>(0);
const serverTotalRecord = ref<number>(0);
const serverSummary = ref<any>({});
const loading = ref(false);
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
        title: $t('material'),
        key: 'material',
        sortable: false,
        align: 'center',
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
        align: 'center',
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
        key: 'updatedWeight',
        sortable: false,
        align: 'end'
    },
    {
        title: $t('updatedAt'),
        key: 'updatedAt',
        sortable: false,
        align: 'center',
    },
    {
        title: $t('updatedBy'),
        key: 'updatedByProfile',
        sortable: false,
        align: 'center',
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
        title: $t('finished'),
        icon: 'mdi-check',
        onChange(item: any) {
            console.log(item)
        }
    },
    {
        title: $t('edit'),
        icon: 'mdi-edit',
        disableState: 'isLocked',
        onChange(item: any) {
            emit('edit', item);
        }
    }
]);
const fetchData = async () => {
    loading.value = true;
    filter.value = {...filter.value};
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
    fetchData();
    useCustomer().groupList();
    useCustomer().list();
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
        :height="$vuetify.display.height - 184"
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
                type="list-item-two-line@2"
            ></v-skeleton-loader>
        </template>
        <template #no-data>
            <UtilEmpty
                :title="$t('noData')"
            />
        </template>
        <template #item.index="{value}">
            {{ value }}.
        </template>
        <template #item.material="{item}">
            <UtilMaterialView
                :level="item.netLevel"
                :code="item.materialCode"
            />
        </template>
        <template #item.type="{item, value}">
            <v-chip
                variant="tonal"
                color="success"
                append-icon="mdi-hexagram"
                label
                size="small"
                v-if="!value"
                :text="$t('fix')"
            ></v-chip>
            <v-chip
                variant="tonal"
                color="primary"
                append-icon="mdi-folder-alert"
                label
                size="small"
                class="font-weight-bold"
                v-if="value"
            >
                {{ $t('manufacturing') }}
            </v-chip>
            <div>
                {{$t(item.manufacturingStage)}}
                <LogicStageStatus :status="item.manufacturingStageStatus" #="{color, icon}">
                    <v-icon :icon="icon" :color="color"></v-icon>
                </LogicStageStatus>
            </div>
        </template>


        <template #item.jewelryInfo="{item}">
            <v-badge
                rounded
                color="error"
                v-model="item.isLocked"
            >
                <template #badge>
                    <div>{{ $t('locked') }}
                        <v-icon>mdi-lock</v-icon>
                    </div>
                </template>
                <UtilJewelryInformation
                    :item="item"
                    :width="320"
                    :show-material="false"
                    :dialog-image="true"
                />
            </v-badge>
        </template>
        <template #item.customer="{value}">
            <div class="d-flex align-center justify-center">
                <LogicCustomer
                    :id="value"
                    #="{customerName, color, group, phone}"
                >
                    <v-card variant="tonal" min-width="200" class="pa-2 flex-column ">
                        <div class="d-flex flex-row justify-space-between"><strong :class="`text-${color}`">{{
                                group
                            }}:</strong>
                            <div class="text-right flex-fill">{{ customerName }}</div>
                        </div>
                        <div class="text-right font-weight-bold">{{ phone }}</div>
                    </v-card>
                </LogicCustomer>
            </div>
        </template>
        <template #item.createdByProfile="{value}">
            <v-sheet
                min-width="120"
                class="pa-2 rounded d-flex flex-row align-center justify-space-between"
                border
            >
                <div>{{ value.firstname }} {{ value.lastname }}</div>
                <div>
                    <v-avatar size="35">
                        <UtilImage
                            :aspect-ratio="1"
                            :src="value.coverbackground"
                        />
                    </v-avatar>
                </div>
            </v-sheet>
        </template>
        <template #item.createdAt="{value}">
            <div class="d-flex justify-center">
                <UtilDateView
                    v-if="value"
                    class="text-body-2"
                    :date="value"
                    format="DD/MM/YYYY hh:mm A"
                    :show-day="true"
                />
            </div>
        </template>
        <template #item.updatedByProfile="{value}">
            <v-sheet
                v-if="value"
                min-width="120"
                class="pa-2 rounded d-flex flex-row align-center justify-space-between"
                border
            >
                <div>{{ value.firstname }} {{ value.lastname }}</div>
                <div>
                    <v-avatar size="35">
                        <UtilImage
                            :aspect-ratio="1"
                            :src="value.coverbackground"
                        />
                    </v-avatar>
                </div>
            </v-sheet>
        </template>
        <template #item.updatedAt="{value}">
            <div class="d-flex justify-center">
                <UtilDateView
                    class="text-body-2"
                    :date="value"
                    format="DD/MM/YYYY hh:mm A"
                    :show-day="true"
                />
            </div>
        </template>
<!--        <template #item.weightInit="{value}">-->
<!--            <div class="font-weight-bold text-subtitle-2">{{ value }}</div>-->
<!--        </template>-->

        <template #item.updatedWeight="{value, item}">
            <strong class="text-indigo">ដើម៖ {{ item.initWeight || '?' }}</strong><br>
            <strong class="text-indigo">បច្ចុប្បន្ន៖ {{ value }}</strong><br>
            <strong class="text-indigo">សំបក៖ {{ item.netWeight }}</strong>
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