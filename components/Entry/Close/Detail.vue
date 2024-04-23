<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    id: any;
    width?: number;
    height?: number;
}

const props = defineProps<Props>();
onMounted(async () => {
    await getDetail();
});
const entryDetailState = useState('entryDetailState');
const headers = ref<Header[]>([
    {
        title: $t('index'),
        align: 'center',
        key: 'index',
        sortable: false,
        width: 20
    },
    {
        title: $t('jewelryInfo'),
        align: 'start',
        key: 'info',
        sortable: false
    },
    {title: $t('weightInfo'), align: 'start', key: 'weight', sortable: false},
    {title: $t('balance'), align: 'center', key: 'balance', sortable: false, width: 120},
    {title: $t('status'), align: 'start', key: 'status', sortable: false},
]);
const items = ref<any[]>()
const loading = ref(false);
const getDetail = async () => {
    loading.value = true;
    const data = await useEntry().detail({
        entryId: props.id
    })
    if (data) {
        items.value = data;
        loading.value = false;
        entryDetailState.value = items.value;
        console.log("Share State", entryDetailState.value);
    }
}
</script>

<template>
    <v-data-table-virtual
        :loading="loading"
        :headers="headers"
        :items="items"
        :height="height"
        :width="width"
        fixed-header
        hover
    >
        <template #top>
            <div class="pa-4 text-subtitle-2 font-weight-bold text-center align-center bg-indigo-lighten-4">
                <span>ពត័មានគ្រឿង</span>
                <v-icon>mdi-ring</v-icon>
            </div>
            <v-divider></v-divider>
        </template>
        <template #loading>
            <v-skeleton-loader
                type="list-item-two-line@2"
            ></v-skeleton-loader>
        </template>
        <template #item.index="{index}">{{ index + 1 }}.</template>
        <template #item.info="{item}">
            <UtilJewelryInformation
                :item="item"
                :width="320"
            />
        </template>
        
        <template #item.weight="{item}">
            <ul class="d-flex flex-column align-start">
                <li>សល់៖ <b class="text-error">{{ item.weightSpare }}</b></li>
                <li>ឲ្យជាង៖ {{ item.weightJeweller }}</li>
                <li>សម្រេច៖ <b class="text-indigo-accent-4">{{ item.isFinished ? item.weightUpdate : '?' }}</b></li>
            </ul>
        </template>
        <template #item.balance="{item}">
            <strong
                :class="item.weightUpdate-item.weightJeweller < 0 ? 'text-error' : 'text-indigo-accent-4'"
            >
                {{ item.isFinished ? item.weightUpdate - item.weightJeweller : '?' }}
            </strong>
        </template>
        <template #item.status="{item}">
            <div class="d-flex flex-column align-start align-content-end">
                <UtilDateView
                    v-if="item.updatedAt && item.updatedBy"
                    class="text-caption "
                    :date="item.updatedAt"
                    format="DD/MM/YYYY hh:mm A"
                />
                <UtilJewelryStatus
                    :item="item"
                />
            </div>
        </template>
        <template #no-data>
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>