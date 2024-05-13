<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    height?: number;
    id?: any;
}

const props = defineProps<Props>();
onMounted(async () => {
    await getDetail();
})
const headers = ref<Header[]>([
    {title: $t('type'), align: 'start', key: 'type', sortable: false, width: 120},
    {title: $t('material'), align: 'center', key: 'material', sortable: false},
    {title: $t('photo'), align: 'center', key: 'photoUrl', sortable: false, width: 120},
    {title: $t('weight'), align: 'end', key: 'weight', sortable: false},
]);
const items = ref<any[]>();
const loading = ref(false)
const getDetail = async () => {
    loading.value = true;
    const data = await useEntry().materialNotes({
        entryId: props.id
    })
    if (data) {
        items.value = data;
        loading.value = false;
    }
}
</script>

<template>
    <v-data-table-virtual
        :height="height ? $vuetify.display.height - height : 600"
        :headers="headers"
        :items="items"
        :loading="loading"
        fixed-header
        hover
    >
        <template #top>
            <div class="pa-4 text-subtitle-2 font-weight-bold text-center align-center bg-indigo-lighten-5">
                <span>ពត័មានបន្ថែម /ទទួលលស់</span>
                <v-icon>mdi-hand-coin-outline</v-icon>
            </div>
            <v-divider></v-divider>
        </template>
        <template #item.type="{item}">
            <v-chip
                size="small"
                variant="text"
                :text="item.isRemaining ? 'ទទួល' : 'បន្ថែម'"
                :prepend-icon="item.isRemaining ? 'mdi-arrow-down-thick' : 'mdi-arrow-up-thick'"
                :color="item.isRemaining ? 'indigo' : 'error'"
            ></v-chip>
        </template>
        <template #item.material="{item}">
            <UtilMaterialView
                :code="item.materialCode"
                :level="item.netLevel"
                size="small"
            />
        </template>
        <template #item.photoUrl="{value}">
            <div class="d-flex align-center justify-center">
                <UtilImage
                    :src="value"
                    :cover="true"
                    :dialog="true"
                    :width="100"
                    :height="70"
                />
            </div>
        </template>
        <template #no-data>
            <span>{{ $t('noData') }}</span>
        </template>
        <template #loading>
            <v-skeleton-loader
                type="list-item-two-line@2"
            ></v-skeleton-loader>
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>