<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    item: any
}

const prop = defineProps<Props>();
const emit = defineEmits(['close']);
const headers = ref<Header[]>([
    {
        title: $t('index'),
        key: 'index',
        sortable: false
    },
    {
        title: $t('jewelryInfo'),
        key: 'info',
        align: 'center',
        width: 400,
    },
    {
        title: $t('action'),
        key: 'action',
        align: 'end',
        sortable: false
    },
])
const serverItem = ref<any[]>();
const loading = ref(false);

const getFetch = async () => {
    loading.value = true;
    const data = await useEntry().detail({entryId: prop.item.id});
    if (data) {
        serverItem.value = data;
        loading.value = false
    }
}
onMounted(async () => {
    await getFetch();
})
</script>

<template>
    <v-card>
        <v-card-title class="text-body-2">
            <span>{{ $t('jewelryUpsert') }}</span>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <v-data-table-virtual
                :headers="headers"
                :items="serverItem"
                :loading="loading"
                hover
                height="500"
            >
                <template #top>
                    <v-sheet class="pa-2">
                        <v-btn
                            variant="elevated"
                            elevation="5"
                            size="large"
                            :text="$t('add')"
                            append-icon="mdi-plus"
                            block
                        ></v-btn>
                    </v-sheet>
                    <v-divider></v-divider>
                </template>
                <template #no-data>
                    <span class="font-weight-bold text-error">{{ $t('noData') }}</span>
                </template>
                <template #loading>
                    <v-skeleton-loader
                        type="table-row@2"
                    ></v-skeleton-loader>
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
            </v-data-table-virtual>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                variant="text"
                @click="emit('close')"
            >
            </v-btn>
            <v-spacer></v-spacer>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>