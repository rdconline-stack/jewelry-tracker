<script setup lang="ts">

const jewelries = ref();
const submitData = inject<any>('submit');
const headers = ref([
  {title: 'Nº', align: 'start', key: 'index', sortable: false},
  {title: 'កូដ', align: 'start', key: 'code'},
  {title: 'រូបភាព 4-VIEW', align: 'center', key: 'photo', sortable: false},
  {title: 'ទម្ងន់ដើម', align: 'center', key: 'weight'},
  {title: 'ទំហំ & ទឹក', align: 'start', key: 'size'},
  {title: '', align: 'end', key: 'action', sortable: false},
]);

const loading = ref(false);
const onFetchData = async () => {
  loading.value = true;
  const {data} = await useFetch('/api/jewelry');
  jewelries.value = data.value;
  loading.value = false
}
const selected = (event: any) => {
  submitData.value.picks.push(event)
}
const isPicked = (event: any) => {
 return submitData.value.picks.some((element: any) => {
    return element === event;
  })
};
onMounted(() => {
  onFetchData();
})
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :height="$vuetify.display.height-130"
      :loading="loading"
      :items="jewelries"
      fixed-header=""
  >
    <!--    filter-->
    <template v-slot:top>
      <v-sheet class="d-flex flex-row align-center pa-2">
        <v-sheet width="300" class="mr-2">
          <v-text-field
              variant="outlined"
              label="Search"
              placeholder="Code,....."
              hide-details
              density="compact"
              clearable=""
          >

          </v-text-field>
        </v-sheet>
        <v-btn
            variant="flat"
            icon="mdi-magnify"
            @click="()=>{
              // console.log(submitData)
            }"
        >
        </v-btn>
      </v-sheet>
      <v-divider></v-divider>
    </template>
    <!--    no data-->
    <template v-slot:no-data>
      <span class="text-warning">NO DATA FOUND!</span>
    </template>
    <!--    data-->
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.code="{item}">
      <span>{{ item.code }}</span>
      <br>
      <strong>{{ item.orderInvoice }}</strong>
    </template>
    <template v-slot:item.photo="{item}">
      <div class="d-flex flex-row justify-center">
        <UtilImage
            :height="80"
            :width="130"
            :src="item.avatarUrl"
            :cover="true"
            :dialog="true"
        />
      </div>
    </template>
    <template v-slot:item.weight="{item}">
      <strong class="text-indigo">{{ item.weightInit }}</strong>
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
    <template v-slot:item.action="{item}">
      <v-btn
          variant="text"
          text="PICK"
          color="warning"
          append-icon="mdi-text-box-plus-outline"
          :disabled="isPicked(item)"
          @click="selected(item)"
      ></v-btn>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>