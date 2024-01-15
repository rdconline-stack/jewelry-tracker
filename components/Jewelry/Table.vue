<script setup>

const emit = defineEmits(['selected']);
const submit = inject('submit');
const headers = ref([
  {title: 'Nº', align: 'start', key: 'index', sortable: false},
  {title: 'កូដ', align: 'start', key: 'code'},
  {title: 'រូបភាព 4-VIEW', align: 'center', key: 'photo', sortable: false},
  {title: 'ទម្ងន់ដើម', align: 'center', key: 'weight'},
  {title: 'ទំហំ & ទឹក', align: 'start', key: 'size'},
  {title: '', align: 'end', key: 'action', sortable: false},
]);

const jewelries = await useFetch('/api/jewelry');
const isPicked = (item) => {
  return submit.value.jewelries.some(j => {
    return j.id === item.id
  })
}
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :items="jewelries?.data?.value"
      :height="$vuetify.display.height-130"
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
              console.log(submit)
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
      <strong>{{ item.order_invoice }}</strong>
    </template>
    <template v-slot:item.photo="{item}">
      <div class="d-flex flex-row justify-center">
        <UtilImage
            :height="80"
            :width="130"
            :src="item.photo_url"
            :cover="true"
            :dialog="true"
        />
      </div>
    </template>
    <template v-slot:item.weight="{item}">
      <strong class="text-indigo">{{ item.weight_init }}</strong>
    </template>
    <template v-slot:item.size="{item}">
      <strong>{{ item.grade }}-</strong>{{ item.size }}
      <br>
      <v-chip
          label=""
          variant="flat"
          :color="item.material_code === 'S' ? 'grey' : 'warning' "
          class="font-weight-bold"
          :text="item.material_code +'-'+item.net_level+'%'"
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
          @click="emit('selected', item)"
      ></v-btn>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>