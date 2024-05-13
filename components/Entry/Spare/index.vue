<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    item: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
onMounted(async () => {
    await getSpareList();
})
const headers = ref<Header[]>([
    {title: $t('jewelryInfo'), align: 'start', key: 'info', sortable: false},
    {title: $t('spareWeight'), align: 'end', key: 'weightSpare', sortable: false},
    {title: $t('action'), align: 'end', key: 'action', sortable: false},
]);
const spareTransaction = ref<any>(null);
const items = ref<any[]>();
const loading = ref(false);
const dialog = ref(false);
const selectedItem = ref<any>()
const getSpareList = async () => {
    loading.value = true;
    const data = await useEntry().detail({entryId: props.item.id});
    if (data) {
        items.value = data;
        items.value = items.value.filter(it => it.weightSpare > 0);
    }
    loading.value = false;
}
const onSelectToPick = (item: any) => {
    selectedItem.value = item;
    dialog.value = true;
}
const onCloseDialog = async (event: any) => {
    if (event) {
        await getSpareList()
        spareTransaction.value.getTransaction()
    }
    dialog.value = false;
}
</script>

<template>
    <v-card width="1200">
        <v-card-title class="text-body-2 font-weight-bold">
            គ្រឿងសល់តាមផ្នែក
            {{ item.entryNumber }}
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0 d-flex flex-row">
            <v-sheet width="600">
                
                <v-data-table-virtual
                    fixed-header
                    :loading="loading"
                    :headers="headers"
                    :items="items"
                    height="500"
                    :no-data-text="$t('noData')"
                >
                    <template #loading>
                        <v-skeleton-loader
                            type="table-row@2"
                        ></v-skeleton-loader>
                    </template>
                  
                    <template v-slot:item.info="{item}">
                        <v-card elevation="5"
                                class="text-body-2 d-flex flex-row align-start ga-2 justify-start my-2 pa-2">
                            <div>
                                <UtilImage
                                    width="130"
                                    :cover="true"
                                    :dialog="true"
                                    :src="item.photoUrls"
                                />
                            </div>
                            <div class="d-flex flex-column align-start ga-2 flex-fill">
                                <div class="font-weight-bold text-indigo">{{ item.jewelryCode }}</div>
                                <div v-if="item.grade || item.size">កម្រិត &ទំហំ៖{{ item.grade }}-{{ item.size }}</div>
                                <div>ទម្ងន់ដើម៖ <b>{{ item.weightInit }}</b></div>
                            </div>
                        </v-card>
                    </template>
                    <template v-slot:item.weightSpare="{value}">
                        <b class="text-error">{{ value }}</b>
                    </template>
                    <template v-slot:item.action="{item}">
                        <v-btn
                            :text="$t('pick')"
                            append-icon="mdi-plus-box"
                            color="success"
                            @click="onSelectToPick(item)"
                        ></v-btn>
                    </template>
                </v-data-table-virtual>
            </v-sheet>
            <v-sheet width="600" class="pa-1">
                <EntrySpareTransactionSpare
                    ref="spareTransaction"
                    :entry-id="item.id"
                />
            </v-sheet>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                variant="tonal"
                color="error"
                @click="emit('close')"
            ></v-btn>
        </v-card-actions>
    </v-card>
    <div>
        <v-dialog
            v-model="dialog"
            width="auto"
            persistent
        >
            <EntrySpareForm
                :item="selectedItem"
                @close="onCloseDialog"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>