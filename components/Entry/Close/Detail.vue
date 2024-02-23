<script setup lang="ts">
interface Props {
  id: number;
}

const props = defineProps<Props>();
const headers = ref([
  {title: 'Nº', align: 'center', key: 'index', sortable: false, width: 20},
  {title: 'ពត៏មានគ្រឿង', align: 'start', key: 'name', sortable: false},
  {title: 'រូបភាព', align: 'center', key: 'photo', sortable: false, width: 120},
  {title: 'ទម្ងន់', align: 'center', key: 'weight', sortable: false, width: 150},
  {title: 'Balance', align: 'center', key: 'balance', sortable: false, width: 120},
  {title: 'Status', align: 'end', key: 'status', sortable: false},
]);
const {data: items} = await useFetch('/api/entry-detail', {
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
      <div class="pa-4 text-subtitle-2 font-weight-bold text-center align-center bg-indigo-lighten-4">
        <span>ពត័មានគ្រឿង</span>
        <v-icon>mdi-ring</v-icon>
      </div>
      <v-divider></v-divider>
    </template>
    <template #item.index="{index}">{{ index + 1 }}.</template>
    <template #item.name="{item}">
      <div class="font-weight-bold pt-1">{{ item.code }}</div>
      <div>
        <UtilMaterialView
            :code="item.materialCode"
            :level="item.netLevel"
        />
        <v-chip variant="text">
          {{ item.grade }}-{{ item.size }}
        </v-chip>
      </div>
    </template>
    <template #item.photo="{item}">
      <div class="d-flex align-center">
        <UtilImage
            :height="90"
            :width="130"
            :cover="true"
            :dialog="true"
            :src="item.initPhotoUrl"/>
      </div>
    </template>

    <template #item.weight="{item}">
      <div class="d-flex flex-column align-start">
        <div>ដើម៖ <b>{{ item.weightInit }}</b></div>
        <div>សល់៖ <b class="text-error">{{ item.weightSpare }}</b></div>
        <div>ឲ្យជាង៖ {{ item.weightJeweller }}</div>
        <div>សម្រេច៖ <b class="text-indigo-accent-4">{{item.isFinished ? item.weightUpdate : '?'}}</b></div>
      </div>
    </template>
    <template #item.balance="{item}">
      <span

          :class="item.weightUpdate-item.weightJeweller < 0 ? 'text-error' : 'text-indigo-accent-4'"
      >{{item.isFinished ? item.weightUpdate - item.weightJeweller : '?'}}</span>
    </template>
    <template #item.status="{item}">
      <div v-if="item.isFinished">
        <v-chip
            text="បានទទួល"
            prepend-icon="mdi-checkbox-outline"
            color="indigo"
            label
            size="small"
        ></v-chip>
      </div>
      <v-chip
          v-else
          text="នៅជាង"
          color="error"
          label
          prepend-icon="mdi-progress-alert"
          size="small"
      ></v-chip>
    </template>
    <template #no-data>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>