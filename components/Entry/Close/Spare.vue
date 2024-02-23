<script setup lang="ts">
interface Props {
  id: number;
}

const props = defineProps<Props>();
const headers = ref([
  {title: 'កូដ', align: 'start', key: 'code', sortable: false},
  {title: 'រូបភាព', align: 'center', key: 'initPhotoUrl', sortable: false, width: 120},
  {title: 'ទម្ងន់សល់', align: 'end', key: 'weightSpare', sortable: false},
]);
const {data: items} = await useFetch('/api/entry-detail', {
  method: 'GET',
  params: {
    entryId: props.id
  }
});
if (items.value) {
  items.value = items.value.filter(it => it.weightSpare > 0);
}
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :items="items"
      fixed-header
      hover
  >
    <template #top>
      <div class="pa-4 text-subtitle-2 font-weight-bold text-center align-center bg-indigo-lighten-4">
        <span>គ្រឿងនៅសល់</span>
      </div>
      <v-divider></v-divider>
    </template>
    <template #item.code="{item}">
      <div class="d-flex flex-column align-start">
        <div>{{item.code}}</div>
        <UtilMaterialView
            :code="item.materialCode"
            :level="item.netLevel"
            size="small"
        />
      </div>
    </template>
    <template #item.initPhotoUrl="{value}">
      <div class="d-flex align-center justify-center">
        <UtilImage
            :src="value"
            :cover="true"
            :dialog="true"
            :width="50"
            :height="50"
        />
      </div>
    </template>
    <template #no-data>
      <span>គ្មានទិន្នន័យ</span>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>