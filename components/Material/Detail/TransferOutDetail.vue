<script setup lang="ts">
import type {Header} from "~/types/type";

interface Prop {
    item: any
}

const props = defineProps<Prop>();
const emit = defineEmits(['close'])
const filter = ref<any>({
})
const headers = ref<Header[]>([
    {
        title: 'Nº',
        key: 'index'
    },
    // {
    //     title: 'អ្នកផ្ទេរ',
    //     key: 'createdByProfile',
    //     align: 'center',
    //     sortable: false,
    //     width: 180
    // },
    {
        title: 'ស្ថានភាព',
        key: 'status',
        align: 'start',
        sortable: false,
    },
    {
        title: 'កាលបរិច្ឆេទផ្ទេរ',
        key: 'createdAt',
        align: 'start',
        sortable: false,
    },
    {
        title: 'រូបភាព',
        key: 'photoUrls',
        sortable: false,
        align: 'center',
    },
    {
        title: 'ពតិមានគ្រឿងផ្ទេរ',
        key: 'info',
        sortable: false,
        align: 'center',
        width: 250
    },
    {
        title: 'ទម្ងន់ផ្ទេរ',
        key: 'quantity',
        sortable: false,
        align: 'center',
    },
    {
        title: 'ផ្ទេរទៅកាន់',
        key: 'toUserProfile',
        sortable: false,
        align: 'center',
    },
    {
        title: '...',
        key: 'action',
        sortable: false,
        align: 'end',
    }
]);
const selectedItem = ref<any>();
const dialog = ref<Boolean>(false)
const serverItems = ref<any[]>();
const serverPagination = ref<any>();
const totalRecords = ref<Number>(0);
const serverSummary = ref<any>();
const loading = ref<Boolean>(false);
const categoryMap = await useMaterial().categoryCategoryMap();
const itemsPerPage = ref(25);
const loadItem = async () => {
    filter.value.createdBy = props.item.userId;
    loading.value = true;
    
    const {records, pagination, summary} = await useMaterial().listMaterialTransfer(filter.value || {})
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
const onCancelSelected = (item: any) => {
    selectedItem.value = item;
    dialog.value = true;
}
const onSubmitCancel = async () => {
    if (selectedItem.value) {
        const res = await useMaterial().updateTransfer({
            id: selectedItem.value.id,
            isDeleted: true,
        })
        await loadItem()
        dialog.value = false;
    }
}
onMounted(async () => {
    await loadItem();
})
</script>

<template>
    <v-card
        width="1200"
    >
        <v-card-title class="text-body-2 font-weight-bold d-flex align-center ga-2">
            <div>
                <v-icon>mdi-arrow-up</v-icon>
                <span>តារាងផ្ទេរចេញ</span>
            </div>
            <v-spacer></v-spacer>
            <div>
                <v-btn
                    icon="mdi-window-close"
                    variant="tonal"
                    @click="emit('close')"
                >
                
                </v-btn>
            </div>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <v-data-table-server
                data-table-virtual
                fixed-header
                height="580"
                :headers="headers"
                :loading="loading"
                :items="serverItems"
                :itemsPerPage="itemsPerPage"
                :itemsLength="totalRecords"
                loading-text="កំពុងដំណើរការ"
                no-data-text="គ្មានទិន្នន័យ"
            >
                <template #loading>
                    <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
                </template>
                <template #item.index="{index}">
                    {{ index + 1 }}.
                </template>
                <template #item.status="{item}">
                    <v-chip
                        v-if="item.isAccepted"
                        append-icon="mdi-check"
                        text="បានទទួល់"
                        color="success"
                        size="small"
                    ></v-chip>
                    <v-chip
                        v-if="item.isDeleted"
                        append-icon="mdi-delete-circle-outline"
                        text="បានលុប"
                        color="error"
                        size="small"
                    ></v-chip>
                </template>
                <template #item.createdByProfile="{value}">
                    <UtilUser
                        class="my-1"
                        :first-name="value.firstname"
                        :last-name="value.lastname"
                        :avatar-url="value.coverbackground"
                    />
                </template>
                <template #item.toUserProfile="{value}">
                    <UtilUser
                        :first-name="value.firstname"
                        :last-name="value.lastname"
                        :avatar-url="value.coverbackground"
                    />
                </template>
                <template #item.createdAt="{value}">
                    <UtilDateView
                        class="text-caption"
                        :date="value"
                        format="DD/MM/YYYY hh:mm aa"
                    />
                </template>
                <template #item.photoUrls="{value}">
                    <UtilImage
                        :width="120"
                        :height="80"
                        :dialog="true"
                        :cover="true"
                        :src="value"
                    />
                </template>
                <template #item.info="{item}">
                    <v-card class="d-flex flex-column justify-center pa-1 align-start" elevation="5" max-width="300">
                        <div class="d-flex ga-3">
                            <v-chip
                                v-if="item.categoryId"
                                label
                                size="small"
                                class="font-weight-bold"
                                variant="elevated"
                                color="indigo-lighten-5"
                                elevation="1"
                            >{{ categoryMap[item?.categoryId].title }}
                            </v-chip>
                            <span>{{ item.title }}</span>
                        </div>
                        <UtilMaterialView
                            :code="item.materialCode"
                            :level="item.netLevel"
                        />
                    </v-card>
                </template>
                <template #item.action="{item}">
                    <v-btn
                        v-if="!item.isAccepted && !item.isDeleted"
                        size="small"
                        :text="$t('Delete')"
                        @click="onCancelSelected(item)"
                    ></v-btn>
                </template>
            </v-data-table-server>
        </v-card-text>
        <v-divider></v-divider>
    </v-card>
    <div>
        <v-dialog
            width="auto"
            v-model="dialog"
        >
            <UtilAskToDelete
                :text="'លុបប្រតិបត្តិការណ៍នេះ?'"
                type="error"
                @disprove="dialog=false"
                @confirm="onSubmitCancel"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>