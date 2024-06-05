<script setup lang="ts">
import type {Pagination} from "~/types/pagination";

const filterModel = defineModel<any>();
const serverItems = ref<any[]>([])
const serverPagination = ref<Pagination | any>();
const serverLimit = ref<number>(0);
const serverTotalRecord = ref<number>(0);
const filter = ref<any>();
const serverSummary = ref<any>({});
const loading = ref(false);
const fetchData = async () => {
    loading.value = true;
    filter.value = {...filter.value, ...filterModel.value};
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

    <v-sheet>
        <v-data-iterator
            :items="serverItems"
            :loading="loading"
            :items-per-page="serverLimit"
            class="border"
        >
            <template #no-data>
                <v-sheet :height="$vuetify.display.height - 175" class="border-t">
                <UtilEmpty
                    :title="$t('noData')"
                />
                </v-sheet>
            </template>
            <template #loader>
                <v-sheet :height="$vuetify.display.height - 175" class="border-t">
                    <v-row dense class="pa-2">
                        <v-col
                            v-for="(_, k) in [0, 1, 2,3,4,5]"
                            :key="k"
                            cols="2"
                            sm="2"
                            xl="2"
                        >
                            <v-skeleton-loader
                                min-height="200"
                                class="border"
                                type="article"
                            ></v-skeleton-loader>
                        </v-col>
                    </v-row>
                </v-sheet>
            </template>
            <template #default="{items}">
                <v-sheet :height="$vuetify.display.height - 175" class="overflow-y-auto">
                    <v-row  dense class="pa-1 ma-0">
                        <v-col
                            class="pa-1"
                            v-for="item in items"
                            cols="2"
                            sm="2"
                            xl="2"
                        >
                            <v-card
                                elevation="0"
                                border
                                min-height="200"
                            >
                                {{item.raw.index}}
                            </v-card>
                        </v-col>
                    </v-row>
                </v-sheet>
            </template>
            <template v-slot:footer="{ page, pageCount, prevPage, nextPage }">
                <v-divider></v-divider>
                <div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
                    <div>{{$t('itemsPerPageText')}}: {{serverItems.length}}</div>
                    <v-sheet width="95">
                        <v-select
                            variant="outlined"
                            density="compact"
                            hide-details
                            v-model="serverLimit"
                            :items="[15,25,50,100]"
                            @update:model-value="handlerPagination({limit: $event})"
                        />
                    </v-sheet>
                    <v-btn
                        :disabled="page === 1"
                        density="comfortable"
                        icon="mdi-arrow-left"
                        variant="tonal"
                        rounded
                        @click="prevPage"
                    ></v-btn>

                    <div class="mx-2 text-caption">
                        Page {{ page }} of {{ pageCount }}
                    </div>

                    <v-btn
                        :disabled="page >= pageCount"
                        density="comfortable"
                        icon="mdi-arrow-right"
                        variant="tonal"
                        rounded
                        @click="nextPage"
                    ></v-btn>
                </div>
            </template>
        </v-data-iterator>
    </v-sheet>

</template>

<style scoped>

</style>