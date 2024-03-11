<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    height?: number;
    selected?: any
}

const props = defineProps<Props>()
const headers = ref<Header[]>([
    {
        title: 'ប្រភេទ',
        key: 'type',
        sortable: false,
    },
    {
        title: 'ប្រភេទស្តុកដំណើរការ',
        key: 'stock',
        sortable: false,
        align: 'end'
    }
])
</script>

<template>
    <v-data-table-virtual
        :headers="headers"
        :height="$vuetify.display.height - height"
    >
        <template #top>
            <slot name="head"></slot>
            <v-divider></v-divider>
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>