<script setup lang="ts">

import {ReportType} from "~/types/report";

const typeReport = ReportType;
const filter = inject<any>('filter');
const dateEventDateRange = (event: any)=> {
  filter.value.start = event.start;
  filter.value.end = event.end;
}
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
          @update:model-value="arg=> {
            console.log(filter)
          }"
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
  </div>
</template>

<style scoped>

</style>