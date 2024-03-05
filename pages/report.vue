<script setup lang="ts">
definePageMeta({
  middleware: "protected"
});
const filter = ref<any>({
  type: null,
  start: null,
  end: null,
  staffId: null,
});
provide('filter', filter);
</script>

<template>
  <div class="d-flex flex-row">
    <v-sheet
        class="py-2"
        width="400"
        :height="$vuetify.display.height - 48"
    >
      <ReportFilter />
    </v-sheet>
    <div
       class="flex-fill bg-indigo-lighten-5"
    >
      <ReportTableLossByStaff
          v-if="filter.type === 'EMPLOYEE'"
      />
      <ReportTableLossInEntry
          v-if="filter.type === 'ENTRY'"
      />
    </div>
  </div>
</template>

<style scoped>

</style>