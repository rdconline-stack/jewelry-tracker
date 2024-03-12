<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    height?: number;
    selected?: any
}

interface ItemData {
    type: string;
    weightLatest: number;
    weightExecute: number;
    createdAt: string;
    createdBy: number;
}

const items = ref<ItemData[]>([
    {
        type: 'ផ្តល់ជាង',
        weightLatest: 200,
        weightExecute: -20,
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        createdBy: 34,
    },
    {
        type: 'បន្ថែមស្តុក',
        weightLatest: 180,
        weightExecute: 200,
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        createdBy: 16,
    },
    {
        type: 'ផ្ទេរចូល',
        weightLatest: 380,
        weightExecute: 200,
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        createdBy: 16,
    },
    {
        type: 'ផ្ទេរចេញ',
        weightLatest: 180,
        weightExecute: -200,
        createdAt: '2023-10-04T15:58:06.326899+07:00',
        createdBy: 16,
    },
])
const props = defineProps<Props>()
const headers = ref<Header[]>([
    {
        title: 'Nº',
        key: 'index',
        width: 20,
        sortable: false
    },
    {
        title: 'ប្រភេទ',
        key: 'type',
        sortable: false,
    },
    {
        title: 'ស្តុកចុងក្រោយ',
        key: 'weightLatest',
        sortable: false,
        align: 'center'
    },
    {
        title: 'ស្តុកប្រតិបត្តិការណ៍',
        key: 'weightExecute',
        sortable: false,
        align: 'center'
    },
    {
        title: 'បង្កើតដោយ',
        key: 'createdBy',
        sortable: false,
        align: 'end'
    },
    {
        title: 'កាលបរិច្ឆេទ',
        key: 'createdAt',
        sortable: false,
        align: 'end'
    }
]);
const staffMap = await useStaff().map();
</script>

<template>
    <v-data-table-virtual
        :headers="headers"
        :height="$vuetify.display.height - height"
        :items="items"
    >
        <template #top>
            <slot name="head"></slot>
            <v-divider></v-divider>
        </template>
        <template #item.index="{index}">
            <b>{{ index + 1 }}.</b>
        </template>
        <template #no-data>
            <div>មិនមានប្រតិបត្តិការណ៍</div>
        </template>
        <template #item.type="{value}">
            <v-chip
                label
                :text="value"
                size="small"
                class="font-weight-bold"
            ></v-chip>
        </template>
        <template #item.weightLatest="{value}">
            <div class="font-weight-bold text-indigo text-body-1">{{ value }}</div>
        </template>
        <template #item.weightExecute="{value}">
            <div
                :class="value > 0 ? 'text-indigo' : 'text-error'"
            >
                <span v-if="value > 0">+</span>
                {{ value }}
            </div>
        </template>
        <template #item.createdBy="{value}">
            <UtilUser
                class="my-1"
                :first-name="staffMap[value]?.name || $t('undefined')"
                :last-name="`${staffMap[value]?.nickname ? '('+ staffMap[value].nickname + ')' : ''}`"
                :avatar-url="staffMap[value]?.avatarUrl || ''"
            />
        </template>
        <template #item.createdAt="{value}">
            <UtilDateView
                :date="value"
                format="DD/MM/YYYY hh:mm"
                class="text-end text-caption"
            />
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>