<script setup lang="ts">
import type {Header} from "~/types/type";

type Props = {
    item: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close'])
const entryCategoryMap = await useEntryCategory().map();
const dialog = ref(false);
const selectedItem = ref<any>();
const headers = ref<Header[]>([
    {
        title: $t('index'),
        key: 'index',
        align: 'start',
        sortable: false,
        maxWidth: '20'
    },
    {
        title: $t('jewelryInfo'),
        sortable: false,
        align: 'center',
        key: 'info'
    },
    {
        title: $t('action'),
        sortable: false,
        key: 'action',
        align: 'end'
    }
])
const items = ref<any>([]);
const loading = ref(false);
const onGetDetail = async () => {
    loading.value = true;
    const res = await useEntry().detail({
        entryId: props.item.id
    });
    if (res) {
        items.value = res
        loading.value = false;
    }
};
const onSelectedItem = (item: any) => {
    selectedItem.value = item;
    if (selectedItem.value) {
        dialog.value = true;
    }
}
const onCloseDialog = async (event: any) => {
    if (event) {
        await onGetDetail();
    }
    dialog.value = false
}
onMounted(async () => {
    await onGetDetail();
})
</script>

<template>
    <v-card width="600">
        <v-card-title
            class="text-body-2 font-weight-bold"
        >
            ដកគ្រឿងចេញពី (
            {{ item.entryNumber }}
            <v-chip
                size="small"
                class="font-weight-bold"
                :append-icon="entryCategoryMap[item.categoryId].icon"
                :text="entryCategoryMap[item.categoryId].title"
                :color="entryCategoryMap[item.categoryId].color"
            ></v-chip>
            )
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <v-data-table-virtual
                fixed-header
                height="500"
                :headers="headers"
                :loading="loading"
                :items="items"
            >
                <template #loading>
                    <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
                </template>
                <template #item.index="{index}">
                    {{ index + 1 }}.
                </template>
                <template #item.info="{item}">
                    <v-card elevation="5" class="text-body-2 d-flex flex-row align-start ga-2 justify-start my-2 pa-2">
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
                <template #item.action="{item}">
                    <v-btn
                        v-if="!item.isFinished"
                        variant="elevated"
                        elevation="4"
                        color="error"
                        append-icon="mdi-restore"
                        :text="$t('return')"
                        @click="onSelectedItem(item)"
                    ></v-btn>
                    <v-chip
                        v-if="item.isFinished"
                        class="font-weight-bold"
                        color="success"
                        label
                        text="បានបញ្ចប់"
                        append-icon="mdi-check-all"
                    ></v-chip>
                
                </template>
            </v-data-table-virtual>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="text"
                text="close"
                @click="emit('close')"
            ></v-btn>
        </v-card-actions>
    </v-card>
    <div>
        <v-dialog
            v-model="dialog"
            width="auto"
        >
            <EntryFormToggleFinishDetail
                :entry-id="item.id"
                :jewelry-id="selectedItem.jewelryId"
                @close="onCloseDialog"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>