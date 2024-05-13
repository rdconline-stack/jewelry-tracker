<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    title?: string;
    item: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close'])
const headers = ref<Header[]>([
    {
        title: $t('index'),
        key: 'index',
        width: 20,
        sortable: false
    },
    {
        title: $t('label'),
        key: 'label',
        sortable: false
    },
    {
        title: $t('updatedBy'),
        key: 'updatedBy',
        sortable: false
    },
    {
        title: $t('updatedAt'),
        key: 'updatedAt',
        sortable: false
    },
    {
        title: $t('description'),
        key: 'description',
        sortable: false
    }
]);
const serverItems = ref<Notes[]>();

watchEffect(() => {
    console.log(props.item);
})
</script>

<template>
    <v-card>
        <v-card width="auto">
            <v-card-title class="text-body-2 d-flex ga-2 align-center font-weight-bold">
                <v-icon>mdi-note-search</v-icon>
                <span>{{ title || '' }}</span>
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-2">
                <v-data-table-virtual
                    :headers="headers"
                    :items="serverItems"
                    :height="500"
                    hover
                    fixed-header
                >
                    <template #no-data>
                        <span>{{ $t('noData') }}</span>
                    </template>
                    <template #loading>
                        <v-skeleton-loader
                            type="list-item-two-line@2"
                        ></v-skeleton-loader>
                    </template>
                </v-data-table-virtual>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    :text="$t('close')"
                    @click="emit('close', null)"
                ></v-btn>
                <v-spacer></v-spacer>
            </v-card-actions>
        </v-card>
    </v-card>
</template>

<style scoped>

</style>