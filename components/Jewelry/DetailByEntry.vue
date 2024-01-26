<script setup lang="ts">

const props = defineProps(['height', 'items'])
const headers = ref([
  {title: 'Code', align: 'start', key: 'name'},
  {title: 'Photo', align: 'center', key: 'photo', sortable: false},
  {title: 'ទំហំ', align: 'start', key: 'size', sortable: false},
  {title: 'ទម្ងន់ដើម', align: 'end', key: 'weightInit'},
  {title: 'ទម្ងន់កែប្រែ', align: 'end', key: 'weightUpdate'},
  {title: 'ទទួលត្រលប់', align: 'end', key: 'isBacked', sortable: false},
]);
const items = ref<any>([]);
const onFetchData = async () => {
  const {data} = await useFetch('/api/jewelry', {
    method: 'GET',
    params: {
      idJewelries: props.items.detail
    }
  });
  items.value = data.value
}
onMounted(()=> {
  onFetchData()
})
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :height="height || 400"
      :items="items"
      fixed-header=""
      item-value="code"
  >
    <template v-slot:item.name="{item, index}">
      {{ index + 1 + '.' + item.code }}
      <div class="font-weight-bold">
        &nbsp; &nbsp; {{item.orderInvoice}}
      </div>
    </template>
    <template v-slot:item.photo="{item}">
      <UtilImage
          :width="130"
          :src="item.avatarUrl"
          :cover="true"
          :dialog="true"
      />
    </template>
    <template v-slot:item.size="{item}">
      <v-sheet width="100">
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
      </v-sheet>
    </template>
    <template v-slot:item.weightUpdate="{value}">
      <span class="font-weight-bold">{{value}}</span>
    </template>
    <template v-slot:item.isBacked="{item}">
      <!--      <v-chip-->
      <!--          class="ma-2"-->
      <!--          color="teal"-->
      <!--          prepend-icon="mdi-checkbox-marked-circle"-->
      <!--          :model-value="true"-->
      <!--          label=""-->
      <!--      >-->
      <!--        បានត្រលប់-->
      <!--      </v-chip>-->
      <v-chip
          class="ma-2"
          color="error"
          prepend-icon="mdi-circle-slice-5"
          :model-value="true"
          label=""
      >
        នៅជាង
      </v-chip>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>