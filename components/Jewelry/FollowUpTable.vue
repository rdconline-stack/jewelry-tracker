<script setup lang="ts">

const props = defineProps({
  filter: {}
});


const serverItems = ref([]);
const loading = ref(true);
const totalItems = ref(0);
const itemsPerPage = ref(15);
const headers = ref([
  {
    title: 'Nº',
    align: 'center',
    sortable: false,
    key: 'index',
    width: 40
  },
  {
    title: 'Code',
    align: 'start',
    key: 'code',
  },
  {
    title: 'ទំហំ',
    align: 'start',
    key: 'size',
    sortable: false,
    width: 200,
  },
  {
    title: 'រូបភាព 4-View',
    align: 'center',
    key: 'photo',
    value: 'avatarUrl',
    sortable: false,
    width: 150,
  },
  {
    title: 'STATUS',
    align: 'center',
    key: 'status',
    value: 'status',
    sortable: false,
  },

])

</script>

<template>
  <v-data-table-server
      fixed-header
      fixed-footer
      v-model:items-per-page="itemsPerPage"
      :height="$vuetify.display.height - 185"
      :headers="headers"
      :items-length="totalItems"
      :items="serverItems"
      :loading="loading"
      item-value="id"
      hover
      color="success"
  >
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.code="{item}">
      <div>
        <span>{{ item.code }}</span>
        <div class="text-indigo font-weight-bold">{{ item.orderInvoice }}</div>
      </div>
    </template>
    <template v-slot:item.photo="{value}">
      <UtilImage
          class="my-1"
          :width="130"
          :src="value"
          :dialog="true"
      />
    </template>
    <template v-slot:item.size="{item}">
      <strong>{{ item.grade }}-</strong>{{ item.size }}
      <br>
      <v-chip
          label=""
          variant="flat"
          :color="item.materialCode === 'S' ? 'grey' : 'warning' "
          class="font-weight-bold"
          :text="item.materialCode +'-'+item.netLevel+'%'"
      >
      </v-chip>
    </template>
    <template v-slot:no-data>
      <div class="font-weight-bold text-error">Empty data! (
        <v-icon>mdi-help</v-icon>
        )
      </div>
    </template>
    <template v-slot:footer.prepend>
      <v-divider></v-divider>
      <div class="pa-2">
      </div>
    </template>
  </v-data-table-server>
</template>

<style scoped>

</style>