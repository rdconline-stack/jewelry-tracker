<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    height?: number;
    id?: any;
}

const props = defineProps<Props>();
onMounted(async () => {
    await getStoneDetail();
})
const headers = ref<Header[]>([
    {title: $t('type'), align: 'start', key: 'type', sortable: false},
    {title: $t('photo'), align: 'center', key: 'photoUrl', sortable: false},
    {title: $t('size'), align: 'center', key: 'length', sortable: false},
    {title: $t('weight'), align: 'end', key: 'weight', sortable: false},
]);
const items = ref<any[]>();
const loading = ref(false);
const getStoneDetail = async () => {
    loading.value = true
    const data = await useEntry().stoneNotes({entryId: props.id})
    if (data) {
        items.value = data;
        loading.value = false;
    }
}
</script>

<template>
    <v-data-table-virtual
        :height="height ? $vuetify.display.height - height : 600"
        :loading="loading"
        :headers="headers"
        :items="items"
        fixed-header
        hover
    >
        <template #loading>
            <v-skeleton-loader
                type="list-item-two-line">
                
            </v-skeleton-loader>
        </template>
        <template #top>
            <div class="pa-4 text-subtitle-2 font-weight-bold text-center align-center bg-indigo-lighten-5">
                <span>ពត័មានបន្ថែម /ទទួលត្បូង</span>
                <v-icon>mdi-diamond-outline</v-icon>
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
        <template #item.length="{item}">
            <div class="text-caption d-flex flex-column align-start">
                <!--        <div>{{stoneMap[item.stoneTypeId].name}}</div>-->
                <div>ទំហំ៖ <b>{{ item.length }}mm</b></div>
            </div>
        </template>
        <template #item.weight="{value}">
            {{ value }}
        </template>
        <template #no-data>
            <span>{{ $t('noData') }}</span>
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>