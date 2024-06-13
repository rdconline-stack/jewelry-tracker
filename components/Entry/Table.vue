<script setup lang="ts">

import type {Action} from "~/types/action";
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import EntryGraph from "./Graph/index.vue"
import EntryNote from "./Note/index.vue"
import EntryAccessory from "./Accessory/index.vue";
import EntryFormUpsertJeweller from "./Form/UpsertJeweller.vue";
import EntrySpare from "./Spare/index.vue";
import UtilAskToDelete from "../Util/AskToDelete.vue";
import PrintEntry from "../Print/Entry.vue";

defineEmits(['viewDetail']);
const filter = inject<any>('entryFilter');
const loading = useState('entryLoading', () => false);
const overloading = ref(false);
const headers = ref<Header[]>(
    [
        {
            title: $t('index'),
            align: 'start',
            sortable: false,
            key: 'index'
        },
        {
            title: $t('entryNumber'),
            sortable: false,
            key: 'id',
            align: 'start'
        },
        {
            title: $t('createdBy'),
            key: 'createdBy',
            align: 'start',
            sortable: false,
        },
        {
            title: $t('createdAt'),
            key: 'createdAt',
            align: 'start',
            sortable: false,
        },
        {
            title: $t('jeweller'),
            key: 'jewellerIds',
            align: 'end',
            sortable: false,
        },
        {
            title: $t('photo'),
            key: 'photoUrls',
            align: 'center',
            sortable: false
        },
        {
            title: $t('material'),
            key: 'materialCode',
            align: 'center',
            sortable: false
        },
        {
            title: $t('weight'),
            key: 'weightInit',
            align: 'start',
            sortable: false
        },
        {
            title: $t('status'),
            key: 'totalProgress',
            align: 'center',
            sortable: false
        },
        {
            title: '',
            key: 'action',
            align: 'end',
            sortable: false
        },
    ]
);
const itemsPerPage = ref(25);
const serverPagination = ref<Pagination | any>({});
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const dialogComponent = shallowRef();
const dialog = ref(false);
const dynamicPropsAndEvents = shallowRef<any>({
    props: {},
    events: {}
});
const actions: Action[] = [

    {
        title: $t('detail'),
        icon: 'mdi-printer',
        disableState: 'isClosed',
        coverState: 'isClosed',
        onChange(item: any) {
            dynamicPropsAndEvents.value = {
                props: {item},
                events: {close: closeDialog}
            }
            dialogComponent.value = PrintEntry;
            dialog.value = true;
        }
    },
    // {
    //     title: $t('chart') + ' ' + $t('progress'),
    //     icon: 'mdi-fence',
    //     disableState: 'isClosed',
    //     coverState: 'isClosed',
    //     onChange(item: any) {
    //         dynamicPropsAndEvents.value = {
    //             props: {item},
    //             events: {close: closeDialog}
    //         }
    //         dialogComponent.value = EntryGraph;
    //         dialog.value = true;
    //     }
    // },
    {
        title: $t('table') + ' ' + $t('remark'),
        icon: 'mdi-swap-vertical-variant',
        disableState: 'isClosed',
        coverState: 'isClosed',
        async onChange(item: any) {
            overloading.value = true;
            dynamicPropsAndEvents.value = {
                props: {
                    item,
                    notes: await useEntry().entryNotes({entryId: item.id}),
                },
                events: {close: closeDialog}
            }
            overloading.value = false;
            dialogComponent.value = EntryNote;
            dialog.value = true;
        }
    },
    {
        title: `${$t('add')} | ${$t('return')} ${$t('weight')}`,
        icon: 'mdi-swap-vertical-circle',
        disableState: 'isClosed',
        coverState: 'isClosed',
        onChange(item: any) {
            dynamicPropsAndEvents.value = {
                props: {item},
                events: {close: closeDialog}
            }
            dialogComponent.value = EntryAccessory;
            dialog.value = true;
        }
    },
    {
        title: `${$t('set')} ${$t('jeweller')}  ${$t('entry')}`,
        icon: 'mdi-account-multiple',
        disableState: 'isClosed',
        coverState: 'isClosed',
        onChange(item: any) {
            dynamicPropsAndEvents.value = {
                props: {entry: item},
                events: {close: closeDialog}
            }
            dialogComponent.value = EntryFormUpsertJeweller;
            dialog.value = true;
        }
    },
    {
        title: $t('edit'),
        icon: 'mdi-transit-connection-horizontal',
        enableState: 'isDeletable',
        coverState: 'isClosed',
        onChange(item: any) {
            navigateTo({
                name: 'entry-edit-id',
                params: {id: item.id}
            })
        }
    },
    {
        title: $t('spareEntry'),
        icon: 'mdi-text-box-minus-outline',
        disableState: 'isClosed',
        coverState: 'isClosed',
        onChange(item: any) {
            dynamicPropsAndEvents.value = {
                props: {item},
                events: {close: closeDialog}
            }
            dialogComponent.value = EntrySpare;
            dialog.value = true;
        }
    },
    {
        title: $t('closeEntry'),
        icon: 'mdi-tooltip-check-outline',
        enableState: 'isClosable',
        coverState: 'isClosed',
        onChange(item: any) {
            navigateTo(`/entry/close?id=${item.id}`)
        }
    },
    {
        title: $t('returnClosedEntry'),
        icon: 'mdi-tooltip-check-outline',
        coverState: 'isClosable',
        showState: 'isClosed',
        enableState: 'isClosed',
        onChange(item: any) {
            dynamicPropsAndEvents.value = {
                props: {text: `${$t('areYouSure')} ${$t('return')} ? ${item.entryNumber}`},
                events: {disprove: closeDialog, confirm: cancelClosedEntry}
            }
            dialogComponent.value = UtilAskToDelete;
            dialog.value = true;
        }
    }
];
const closeDialog = (event: any) => {
	dialog.value = false;
	if (event) {
		fetchServerItems();
	}
}
const getTotalProgress = (finished: number, total: number) => {
    return (finished / total) * 100;
}
const fetchServerItems = async () => {
    loading.value = true;
    const {records, pagination, summary} = await useEntry().list(filter.value || {})
    if (records) {
        serverItems.value = records || [];
    }
    if (serverPagination) {
        serverPagination.value = pagination;
    }
    if (summary) {
        serverSummary.value = summary;
    }
    loading.value = false;
}
const cancelClosedEntry = async () => {
    const data = await useEntry().toggleCloseProgress({
        entryId: dynamicPropsAndEvents.props.item?.id,
        isClosed: false,
    });
    if (data) {
        dialog.value = false
        await fetchServerItems();
    }
}
const handlerPagination = (event: any) => {
    filter.value = useUtil().handlePageChange(event, filter.value);
    fetchServerItems();
}
defineExpose({
    fetchServerItems
})
</script>

<template>
    <div>
        <v-data-table-server
                hover
                fixed-header
                fixed-footer
                :headers="headers"
                :items="serverItems"
                :loading="loading"
                :height="$vuetify.display.height-185"
                :itemsPerPage="itemsPerPage"
                :itemsLength="serverPagination.totalRecord || 0"
                :itemsPerPageText="$t('itemsPerPageText')"
                @update:itemsPerPage="handlerPagination({limit: $event})"
                @update:page="handlerPagination({page: $event})"
                @update:sortBy="handlerPagination({sortBy: $event})"
        >
            <template #loading>
                <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
            </template>
            <!--      @update:options="fetchServerItems"-->
            <template #item.id="{item}">
                <div class="d-flex flex-column align-start ga-2 ">
                    <v-badge
                        floating
                        color="primary"
                        v-model="item.isClosed"
                        icon="mdi-check-all"
                    >
                        <a href="#" @click="$emit('viewDetail', item.entryNumber)" class="font-weight-bold">{{ item.entryNumber }}</a>
                    </v-badge>

                    <LabelCategory
                        :id="item.categoryId"
                        size="small"
                    />
                </div>
            </template>
            <template #item.createdAt="{value}">
                <UtilDateView
                        :date="value"
                        format="DD/MM/YYYY hh:mm a"
                        :show-day="true"
                />
            </template>
            <template #item.createdBy="{item}">
                <UtilUser
                        :first-name="item.createdByProfile?.firstname || ''"
                        :last-name="item.createdByProfile?.lastname || ''"
                        :avatar-url="item.createdByProfile?.coverbackground || ''"
                />
            </template>
            <template #item.photoUrls="{value}">
                <div class="d-flex justify-center pa-1">
                    <UtilPhotos
                            v-if="value"
                            :src="value"
                    />
                </div>

            </template>
            <template #item.jewellerIds="{value}">
                <div class="d-flex justify-end" v-if="value && value.length">
                    <LabelStaff :staffs="value"/>
                </div>
            </template>
            <template #item.materialCode="{item}">
                <UtilMaterialView
                        v-if="item.materialCode"
                        :code="item.materialCode"
                        :level="item.netLevel"
                />
                <span v-else>N/A</span>
            </template>
            <template #item.weightInit="{item}">
                <EntryWeight
                        :init="item.weightInit"
                        :complement="item.weightComplement"
                        :spare="item.weightSpare"
                        :added="item.weightAdded"
                        :jeweller="item.weightJeweller"
                        :remaining="item.weightRemaining"
                        :update="item.weightUpdate"
                        :is-balance="false"
                />
            </template>
            <template #item.totalProgress="{item}">
                <v-sheet>
                    <LogicProgressColor v-slot="{color}"
                                        :percent="getTotalProgress(item.totalProgress, item.totalCount)">
                        <v-progress-linear
                                :color="color"
                                :model-value="getTotalProgress(item.totalProgress, item.totalCount)"
                        ></v-progress-linear>
                    </LogicProgressColor>
                    ({{ item.totalProgress }}/{{ item.totalCount }})
                </v-sheet>
            </template>
            <template #item.action="{item}">
                <UtilActions
                        :item="item"
                        :lists="actions"
                >
                </UtilActions>
            </template>

            <template #no-data>
                <UtilEmpty
                        :title="$t('noData')"
                />
            </template>
            <template #footer.prepend>
                <div><b class="text-warning">*{{$t('note')}}:</b> {{$t('closableNote')}}</div>
                <v-spacer></v-spacer>
            </template>
        </v-data-table-server>
        <v-dialog
                v-model="dialog"
                width="auto"
                persistent
                no-click-animation
        >
            <component
                    :is="dialogComponent"
                    v-bind="dynamicPropsAndEvents.props"
                    v-on="dynamicPropsAndEvents.events"
            />
        </v-dialog>
        <v-overlay
            :model-value="overloading"
            class="align-center justify-center"
        >
            <v-progress-circular
                color="primary"
                size="64"
                indeterminate
            ></v-progress-circular>
        </v-overlay>
    </div>
</template>

<style scoped>

</style>