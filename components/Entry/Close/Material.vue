<script setup lang="ts">
interface Props {
  id: number;
}

const props = defineProps<Props>();
const headers = ref([
  {title: 'ប្រភេទ', align: 'start', key: 'type', sortable: false, width: 120},
  {title: 'ទឹក', align: 'center', key: 'material', sortable: false},
  {title: 'រូបភាព', align: 'center', key: 'photoUrl', sortable: false, width: 120},
  {title: 'ទម្ងន់', align: 'end', key: 'weight', sortable: false},
]);
const {data: items} = await useFetch('/api/entry-material-note', {
  method: 'GET',
  params: {
    entryId: props.id
  }
});
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :items="items"
      fixed-header
      hover
  >
    <template #top>
      <div class="pa-4 text-subtitle-2 font-weight-bold text-center align-center bg-indigo-lighten-5">
        <span>ពត័មានបន្ថែម /ទទួលលស់</span>
        <v-icon>mdi-hand-coin-outline</v-icon>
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
    <template #item.material="{item}">
      <UtilMaterialView
          :code="item.materialCode"
          :level="item.netLevel"
          size="small"
      />
    </template>
    <template #item.photoUrl="{value}">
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