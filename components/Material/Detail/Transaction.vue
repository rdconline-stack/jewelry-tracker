<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    height?: number;
    selected?: any
}

const props = defineProps<Props>()
const headers = ref<Header[]>([
    {
        title: 'Nº',
        key: 'index',
        width: 20,
        sortable: false
    },
    {
        title: 'ប្រភេទ',
        key: 'kind',
        sortable: false,
    },
    {
        title: 'ស្តុកដើមគ្រា',
        key: 'earlyQuantity',
        sortable: false,
        align: 'center'
    },
    {
        title: 'ស្តុកប្រតិបត្តិការណ៍',
        key: 'quantity',
        sortable: false,
        align: 'center'
    },
    {
        title: 'បង្កើតដោយ',
        key: 'createdByProfile',
        sortable: false,
        align: 'end'
    },
    {
        title: 'កាលបរិច្ឆេទ',
        key: 'createdAt',
        sortable: false,
        align: 'end'
    }
]);
const serverItems = ref<any[]>()
const loading = ref(false);
const filter = ref<any>({
    materialId: null
});
const serverPagination = ref<any>();
const totalRecords = ref<Number>(0)
const itemsPerPage = ref(10);
const serverSummary = ref(null);
const loadItems = async () => {
    loading.value = true;
    filter.value.materialId = props.selected.id;
    filter.value.limit = itemsPerPage.value;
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
const onPrintData = () => {
    alert('Print Transaction!')
}
watchEffect(async () => {
    if (props.selected) {
        await loadItems();
    }
})

</script>

<template>
    <v-data-table-server
        :headers="headers"
        :height="$vuetify.display.height - height"
        :items="serverItems"
        :items-length="totalRecords"
        :loading="loading"
        :items-per-page="itemsPerPage"
        show-expand
        loading-text="loading data...."
        fixed-header
    >
        <template #top>
            <slot name="head"></slot>
            <v-divider></v-divider>
        </template>
        <template #item.index="{index}">
            <b>{{ index + 1 }}.</b>
        </template>
        <template #loading>
            <v-skeleton-loader type="table-row@1"></v-skeleton-loader>
        </template>
        <template #no-data>
            <div>មិនមានប្រតិបត្តិការណ៍</div>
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
                    :first-name="value.firstname"
                    :last-name="value.lastname"
                    :avatar-url="value.coverbackground"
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
            <v-divider></v-divider>
            <div class="pa-1 d-flex align-center">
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
</template>

<style scoped>

</style>