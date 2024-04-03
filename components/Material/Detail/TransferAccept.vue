<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    item: any
}

type ItemDataType = {
    sender: number;
    senderAt: string;
    title: string;
    tag: string;
    materialCode: string;
    netLevel: number;
    weightTransfer: number;
    acceptedBy: number | null;
    acceptedAt: string | null;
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
        key: 'senderAt',
        align: 'start',
        sortable: false,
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
        key: 'weightTransfer',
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
const filter = ref<any>();
const serverItems = ref<any[]>([]);
const items = ref<ItemDataType[]>([]);
const serverPagination = ref<any>();
const totalRecords = ref<Number>(0);
const serverSummary = ref<any>();
const loadItems = async () => {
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
const staffMap = await useStaff().map();
const selectedItem = ref<ItemDataType>();
const onAccept = (item: ItemDataType) => {
    dialog.value = true
    selectedItem.value = item
}
onMounted(async ()=> {
     await loadItems();
})
const onSubmitAccept = () => {

}
</script>

<template>
    <v-card>
        <v-card-title class="font-weight-bold text-body-2 text-indigo">
            <v-icon>mdi-download-multiple</v-icon>
            ទទួលត្រលប់ផ្ទេរ ({{ item?.title }})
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
                <template #item.index="{index}">
                    <b>{{ index + 1 }}.</b>
                </template>
                <template #item.sender="{value}">
                    <UtilUser
                        class="my-1"
                        :first-name="staffMap[value]?.name || $t('undefined')"
                        :last-name="`${staffMap[value]?.nickname ? '('+ staffMap[value].nickname + ')' : ''}`"
                        :avatar-url="staffMap[value]?.avatarUrl || ''"
                    />
                </template>
                <template #item.senderAt="{value}">
                    <UtilDateView
                        :date="value"
                        format="DD/MM/YYYY hh:mm"
                    />
                </template>
                <template #item.info="{item}">
                    <v-card class="pa-2 d-flex flex-column align-start" elevation="5" height="60" max-width="300">
                        <div class="pl-2 pb-1"><b>{{ item.tag }}-</b><span>{{ item.title }}</span></div>
                        <UtilMaterialView
                            :code="item.materialCode"
                            :level="item.netLevel"
                        />
                    </v-card>
                </template>
                <template #item.weightTransfer="{value}">
                    <b>{{ value }}</b>
                </template>
                <template #item.action="{item}">
                    <div v-if="item.acceptedAt" class="d-flex flex-row ga-2 align-center">
                        <UtilUser
                            class="my-1"
                            :first-name="staffMap[item.acceptedBy]?.name || $t('undefined')"
                            :last-name="`${staffMap[item.acceptedBy]?.nickname ? '('+ staffMap[item.acceptedBy].nickname + ')' : ''}`"
                            :avatar-url="staffMap[item.acceptedBy]?.avatarUrl || ''"
                        />
                        <UtilDateView
                            :date="item.acceptedAt"
                            format="DD/MM/YYYY hh:mm"
                        ></UtilDateView>
                    </div>
                    <div v-else-if="!item.acceptedAt">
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
                :text="`បញ្ជាក់ទទួលស្តុកទម្ងន់៖ ${selectedItem?.weightTransfer} ?`"
                type="error"
                @disprove="arg => {
                    dialog = false;
                }"
                @confirm="arg => {
                    dialog = false;
                }"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>