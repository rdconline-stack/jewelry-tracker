<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    entryId: number;
}

const props = defineProps<Props>();
onMounted(async () => {
    await getTransaction();
})
const headers = ref<Header[]>([
    {
        title: $t('createdAt'),
        align: 'start',
        key: 'updatedAt',
        sortable: false,
    },
    // {
    //     title: $t('jewelryInfo'),
    //     align: 'start',
    //     key: 'info',
    //     sortable: false
    // },
    {
        title: $t('spareWeight') + ' ' + $t('use'),
        align: 'center',
        key: 'changes',
        sortable: false,
    },
    {
        title: $t('note'),
        align: 'center',
        key: 'title',
        sortable: false,
    },
]);
const loading = ref(false);
const items = ref<any[]>();
const getTransaction = async () => {
    loading.value = true
    const data = await useEntry().entryNotes({entryId: props.entryId})
    if (data) {
        items.value = data;
        items.value = items.value?.filter((value) => {
            return value && value.label === 'weight_spare';
        }).reverse();
    }
    loading.value = false
}
defineExpose({getTransaction})
</script>

<template>
    <v-data-table-virtual
        class="elevation-5 text-body-2"
        :headers="headers"
        :items="items"
        height="500"
        fixed-header
        :loading="loading"
        :no-data-text="$t('noData')"
    >
        <template #loading>
            <v-skeleton-loader
                type="table-row@1"
            ></v-skeleton-loader>
        </template>
        <template #item.updatedAt="{value}">
            <UtilDateView
                class="text-uppercase"
                :date="value"
                format="DD/MM/YYYY hh:mm aa"
            />
        </template>
        <template #item.title="{value}">
            <UtilNoteView
                :width="150"
                :note="value"
            />
        </template>
    
    </v-data-table-virtual>
</template>

<style scoped>

</style>