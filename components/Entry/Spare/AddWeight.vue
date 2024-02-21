<script setup lang="ts">
import {useDateFormat, useTimeAgo} from "@vueuse/core";

interface Props {
  items: any[];
}
const props = defineProps<Props>()
const headers = [
  {title: 'កាលបរិច្ឆេទ', align: 'start', key: 'date', sortable: false, width: 200},
  {title: 'កូដ', align: 'start', key: 'code', sortable: false},
  {title: 'ទម្ងន់យកទៅ', align: 'center', key: 'weight', sortable: false, width: 120},
  {title: 'ចំណាំ', align: 'center', key: 'note', sortable: false, width: 150},

]
</script>

<template>
  <v-data-table-virtual
      class="elevation-5 text-body-2"
      :headers="headers"
      :items="items"
      height="500"
      fixed-header
  >
    <template #item.date="{value}">
      <div class="font-weight-bold text-caption">{{useDateFormat(value, 'DD/MM/YYYY hh:mm').value}}</div>
      <div>{{useTimeAgo(value).value}}</div>
    </template>
    <template #item.note="{value}">
      <UtilNoteView
          :width="150"
          :note="value"
      />
    </template>
    <template #no-data>
      <span class="text-error font-weight-light">មិនទាន់មានការបន្ថែមអោយជាង</span>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>