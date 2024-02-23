<script setup lang="ts">
interface Props {
  id: number;
}

const props = defineProps<Props>();
const headers = ref([
  {title: 'ប្រភេទ', align: 'start', key: 'type', sortable: false},
  {title: 'រូបភាព', align: 'center', key: 'photoUrl', sortable: false, width: 70},
  {title: 'ទំហំ', align: 'center', key: 'length', sortable: false},
  {title: 'ទម្ងន់', align: 'end', key: 'weight', sortable: false},
]);
const {data: items} = await useFetch('/api/entry-stone-note', {
  method: 'GET',
  params: {
    entryId: props.id
  }
});
const stoneMap = await useStone();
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
        <span>ពត័មានបន្ថែម /ទទួលត្បូង</span>
        <v-icon>mdi-diamond-outline</v-icon>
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
    <template #item.length="{item}">
      <div class="text-caption d-flex flex-column align-start">
        <div>{{stoneMap[item.stoneTypeId].name}}</div>
        <div>ទំហំ៖ <b>{{item.length}}mm</b></div>
      </div>
    </template>
    <template #item.weight="{value}">
      {{value}}L
    </template>
    <template #no-data>
      <span>គ្មានទិន្នន័យ</span>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>