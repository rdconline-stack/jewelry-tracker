<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    item: any
}

const props = defineProps<Props>();
const emits = defineEmits(['close']);
const dialog = ref(false);
const loading = ref(false);
const headers = ref<Header[]>([
    {
        title: 'Nº',
        key: 'index',
        width: 20,
        sortable: false,
    },
    {
        title: 'អ្នកផ្ទេរ',
        key: 'createdByProfile',
        align: 'center',
        sortable: false,
        width: 180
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
        title: '...',
        key: 'action',
        sortable: false,
        align: 'end',
    }
]);
const categoryMap = await useMaterial().categoryCategoryMap();
const filter = ref<any>({
    toUserId: null
});
const serverItems = ref<any[]>([]);
const serverPagination = ref<any>();
const totalRecords = ref<Number>(0);
const serverSummary = ref<any>();
const selectedItem = ref<any>();
const loadItems = async () => {
    filter.value.toUserId = props.item.userId;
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
const onAccept = (item: any) => {
    selectedItem.value = item;
    dialog.value = true;
}
onMounted(async () => {
    await loadItems();
})
const onSubmitAccept = async () => {
    if (selectedItem.value){
        const res = await useMaterial().updateTransfer({id: selectedItem.value.id, isAccepted: true});
        dialog.value = false;
       await loadItems()
    }
}
</script>

<template>
    <v-card>
        <v-card-title class="font-weight-bold text-body-2 text-indigo">
            <v-icon>mdi-download-multiple</v-icon>
            ទទួលត្រលប់ផ្ទេរ
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text
            class="pa-0"
        >
            <v-data-table-virtual
                fixed-header
                height="500"
                :loading="loading"
                :headers="headers"
                :items="serverItems"
                loading-text="កំពុងដំណើរការ"
                no-data-text="គ្មានទិន្នន័យ"
            >
                <template #loading>
                    <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
                </template>
                
                <template #item.index="{index}">
                    <b>{{ index + 1 }}.</b>
                </template>
                <template #item.createdByProfile="{value}">
                    <UtilUser
                        class="my-1"
                        :first-name="value.firstname"
                        :last-name="value.lastname"
                        :avatar-url="value.coverbackground"
                    />
                </template>
                <template #item.createdAt="{value}">
                    <UtilDateView
                        :date="value"
                        format="DD/MM/YYYY hh:mm"
                    />
                </template>
                <template #item.photoUrls="{value}">
                    <UtilImage
                        :src="value"
                        :cover="true"
                        :dialog="true"
                        :width="120"
                        :height="80"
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
                <template #item.quantity="{value}">
                    <div class="font-weight-bold">{{ value }}</div>
                </template>
                <template #item.action="{item}">
                    <div v-if="item.isAccepted" class="d-flex flex-row ga-2 align-center">
                        <UtilUser
                            class="my-1"
                            :first-name="item.updatedByProfile?.firstname "
                            :last-name="item.updatedByProfile?.lastname"
                            :avatar-url="item.updatedByProfile?.coverbackground"
                        />
                        <UtilDateView
                            :date="item.updatedAt"
                            format="DD/MM/YYYY hh:mm"
                        />
                    </div>
                    <div v-else-if="!item.isAccepted">
                        <v-btn
                            variant="elevated"
                            elevation="5"
                            color="indigo"
                            text="ទទួល"
                            append-icon="mdi-arrow-down"
                            @click="onAccept(item)"
                        ></v-btn>
                    </div>
                </template>
            </v-data-table-virtual>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="text"
                text="close"
                color="error"
                @click="emits('close')"
            ></v-btn>
            <v-spacer></v-spacer>
        
        </v-card-actions>
    </v-card>
    <div>
        <v-dialog
            v-model="dialog"
            persistent
            width="auto"
        >
            <UtilAskToDelete
                :text="`បញ្ជាក់ទទួលស្តុកទម្ងន់៖ ${selectedItem.quantity} ?`"
                type="error"
                @disprove="arg => {
                    dialog = false;
                }"
                @confirm="onSubmitAccept"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>