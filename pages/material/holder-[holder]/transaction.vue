<script setup lang="ts">
import MaterialDetailAddMoreStock from "~/components/Material/Detail/AddMoreStock.vue"
import MaterialDetailTransferOut from "~/components/Material/Detail/TransferOut.vue"
import MaterialFormStockItem from "~/components/Material/Form/StockItem.vue"
import type {ActionButton, Header} from "~/types/type";

const prop = defineProps<{
    id?: number;
    item?: any;
}>();
const emit = defineEmits(['change']);
const itemComputed = computed(() => prop.item);
const route = useRoute();
const materialId = computed(() => parseInt(<string>route.query.materialId));
const dialog = ref(false);
const dialogTransferOut = ref(false);
const toggleButton = ref(0)
const actionMaterialButtons = ref<ActionButton[]>([
    {
        title: $t('add') + $t('stock'),
        icon: 'mdi-import',
        showBadge: false,
        onClick() {
            componentType.value = MaterialDetailAddMoreStock;
            propsAndEvents.value = {
                props: {
                    materialId: materialId.value
                },
                events: {
                    close: closeDialog
                }
            }
            dialog.value = true;
        }
    },
    {
        title: $t('transferOut'),
        icon: 'mdi-transfer-up',
        showBadge: false,
        onClick() {
            componentType.value = MaterialDetailTransferOut;
            propsAndEvents.value = {
                props: {
                    item: itemComputed.value
                },
                events: {
                    close: closeDialog
                }

            }
            dialog.value = true
        }
    },
    {
        title: $t('edit'),
        showBadge: false,
        icon: 'mdi-note-edit-outline',
        onClick() {
           componentType.value = MaterialFormStockItem;
           propsAndEvents.value = {
               props: {
                   type: 'EDIT',
                   item: itemComputed.value
               },
               events: {
                   close: closeDialog
               }
           }
           dialog.value = true
        }
    }
]);
const headers = ref<Header[]>([
    {
        title: 'Nº',
        key: 'index',
        width: 20,
        sortable: false
    },
    {
        title: $t('category'),
        key: 'kind',
        sortable: false,
    },
    {
        title: $t('early'),
        key: 'earlyQuantity',
        sortable: false,
        align: 'center'
    },
    {
        title: $t('quantity'),
        key: 'quantity',
        sortable: false,
        align: 'center'
    },
    {
        title: $t('createdBy'),
        key: 'createdByProfile',
        sortable: false,
        align: 'end'
    },
    {
        title: $t('createdAt'),
        key: 'createdAt',
        align: 'end'
    }
]);
const serverItems = ref<any[]>()
const loading = ref(false);
const serverPagination = ref<any>();
const totalRecords = ref<number>(0)
const itemsPerPage = ref(10);
const serverSummary = ref(null);

const componentType = shallowRef();
const propsAndEvents = shallowRef({
    props: {},
    events: {}
})


const filter = ref<any>({
    materialId: null,
    limit: 10,
    page: 1
});
const loadItems = async () => {
    loading.value = true;
    filter.value.materialId = materialId.value;
    const {records, pagination, summary} = await useMaterial().listTransactionMaterial(filter.value || {})
    if (records) {
        serverItems.value = records || [];
    }
    if (serverPagination) {
        serverPagination.value = pagination;
        totalRecords.value = serverPagination.value.totalRecord;
    }
    if (summary) {
        serverSummary.value = summary;
    }
    loading.value = false;
}
const onPageChange = (options: any) => {
    const pagination = useUtil().handlePageChange(options, filter.value)
    filter.value = {
        ...filter.value,
        ...pagination
    }
}
const onPrintData = () => {
    alert('Print Transaction!')
}
const closeDialog = (event: any) => {
    if (event) {
        loadItems();
        emit('change', event);
    }
    dialog.value = false;
}
onMounted(() => {
    watchEffect(async () => {
        if (materialId.value) {
            await loadItems();
        }
    })
})
</script>

<template>
    <div>
        <v-data-table-server
            :headers="headers"
            :height="$vuetify.display.height - 230"
            :items="serverItems"
            :items-length="totalRecords"
            :loading="loading"
            :items-per-page="itemsPerPage"
            :itemsPerPageText="$t('itemsPerPageText')"
            @update:page="onPageChange({page: $event})"
            @update:sortBy="onPageChange({sortBy: $event[0]})"
            @update:itemsPerPage="onPageChange({limit: $event})"
            show-expand
            fixed-header
        >
            <template #top>
                <div class="d-flex align-center font-weight-bold justify-lg-space-between pa-2 pl-5">
                    <div>
                        <span>{{ $t('transaction') }}</span>
                    </div>
                    <v-btn-group
                        variant="outlined"
                        density="comfortable"
                        class="font-weight-bold"
                        divided
                        mandatory
                        v-model="toggleButton"
                    >
                        <v-btn
                            :disabled="!itemComputed"
                            class="font-weight-bold"
                            v-for="action in actionMaterialButtons"
                            :title="action.title"
                            @click="action.onClick()"
                        >
                            <template #default>
                                <v-badge
                                    :model-value="!!action.showBadge"
                                    dot color="error" floating
                                >
                                    <v-icon>{{ action.icon }}</v-icon>
                                </v-badge>
                            </template>
                        </v-btn>
                    </v-btn-group>
                </div>
                <v-divider></v-divider>
            </template>
            <template #loading>
                <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
            </template>
            <template #no-data>
                <UtilEmpty
                    :title="$t('noData')"
                ></UtilEmpty>
            </template>
            <template #item.type="{value}">
                <v-chip
                    v-if="value"
                    label
                    :text="value"
                    size="small"
                    class="font-weight-bold"
                ></v-chip>
            </template>
            <template #item.quantity="{value}">
                <div
                    class="font-weight-bold"
                    :class="value > 0 ? 'text-indigo' : 'text-error'"
                >
                    <span v-if="value > 0">+</span>
                    {{ value }}
                </div>
            </template>
            <template #item.createdByProfile="{value}">
                <div class="d-flex justify-end">
                    <UtilUser
                        class="my-1"
                        :first-name="value.firstname || ''"
                        :last-name="value.lastname || ''"
                        :avatar-url="value.coverbackground || ''"
                    />
                </div>
            </template>
            <template #item.createdAt="{value}">
                <div class="d-flex justify-end">

                    <UtilDateView
                        :date="value"
                        format="DD/MM/YYYY hh:mm"
                        class="text-end text-caption"
                    />
                </div>
            </template>
            <template v-slot:expanded-row="{ columns, item }">
                <tr>
                    <td :colspan="columns.length">
                        <div class="d-flex justify-space-between align-center">
                            <div>
                                <UtilImage
                                    :height="80"
                                    :cover="true"
                                    :dialog="true"
                                    :width="120"
                                    :src="item.photoUrls"
                                />
                            </div>
                            <div>
                                <UtilNoteView
                                    :width="500"
                                    :height="80"
                                    :note="item.description"
                                />
                            </div>
                        </div>
                    </td>
                </tr>
            </template>
            <template #footer.prepend>
                <div class="pa-0 d-flex align-center mx-3">
                    <v-btn
                        variant="text"
                        append-icon="mdi-printer"
                        @click="onPrintData"
                    >Print
                    </v-btn>
                    |
                </div>
            </template>
        </v-data-table-server>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            width="auto"
            no-click-animation
        >
            <component
                :is="componentType"
                v-bind="propsAndEvents.props"
                v-on="propsAndEvents.events"
            ></component>
        </v-dialog>
    </div>

    <v-dialog
        v-model="dialogTransferOut"
        persistent
        max-width="400"
    >
        <MaterialDetailTransferOut
            :item="itemComputed"
            @close="closeDialog"
        />
    </v-dialog>
    <!--    <v-dialog-->
    <!--        width="320"-->
    <!--        persistent-->
    <!--        v-model="dialog"-->
    <!--        no-click-animation-->
    <!--    >-->
    <!--        <MaterialFormStockItem-->
    <!--            type="EDIT"-->
    <!--            :item="itemComputed"-->
    <!--            @close="closeDialog"-->
    <!--        />-->
    <!--    </v-dialog>-->
</template>

<style scoped>

</style>