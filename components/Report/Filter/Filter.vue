<script setup lang="ts">

import {ReportType} from "~/types/report";

const typeReport = ReportType;
const filter = inject<any>('filter');
const dateEventDateRange = (event: any) => {
    filter.value.start = event.start;
    filter.value.end = event.end;
}
const emit = defineEmits(['filter']);
const entryCategoryList = await useEntryCategory().list();
</script>

<template>
    <div class="d-flex flex-column py-2 align-center">
        <div class="pb-3 text-indigo font-weight-bold text-uppercase text-decoration-underline">filter</div>
        <div class="w-100 px-4">
            <v-select
                variant="outlined"
                density="comfortable"
                prepend-inner-icon="mdi-arrow-bottom-right-thick"
                class="font-weight-bold"
                clearable
                item-value="value"
                label="ប្រភេទ"
                :items="typeReport"
                v-model="filter.type"
            ></v-select>
        </div>
        <UtilDateRange
            :disabled="filter.type === null"
            @select="dateEventDateRange"
        />
        <v-sheet
            height="20"
        ></v-sheet>
        <div class="w-100 px-4"
             v-if="filter.type === 'EMPLOYEE'"
        >
            <UtilPickStaff
                label="ជ្រើសរើសជាង"
                @select="arg => {

        }"
            />
        </div>
        <div
            class="w-100 px-4"
            v-if="filter.type=== 'ENTRY'"
        >
            <v-select
                label="ប្រភេទបញ្ជី"
                prepend-inner-icon="mdi-clipboard-list-outline"
                variant="outlined"
                density="comfortable"
                hide-details
                chips
                item-value="id"
                :items="entryCategoryList"
                v-model="filter.entryCategoryId"
            ></v-select>
        </div>
        <div class="pa-4 w-100">
            <v-btn
                variant="flat"
                text="Filter"
                append-icon="mdi-filter"
                block
                color="indigo"
                @click="emit('filter')"
            >
            
            </v-btn>
        </div>
    </div>
</template>

<style scoped>

</style>