<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";

const jewelries = ref();
const submitData = inject<any>('submit');
const headers = ref([
  {title: 'Nº', align: 'start', key: 'index', sortable: false},
  {title: 'ប្រភេទ', align: 'start', key: 'type', sortable: true},
  {title: 'កាលបរិច្ឆេទ', align: 'start', key: 'date', sortable: true},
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
  submitData.value.picks.push(event);
  console.log(submitData.value.picks);
}
const jewelryTypeFrom = ref([
  'គ្រឿងជួសជុល',
  'គ្រឿងពីចាក់ពុម្ព'
])
const isPicked = (event: any) => {
  return submitData.value.picks.some((element: any) => {
    return element === event;
  })
};
const getTypeColor = (color: string) => {
  if (color === 'FIXING')
    return 'orange'
  else if (color === 'ASSEMBLY')
    return 'indigo'
  else
    return '';
}
const onSearch = () => {
  loading.value = true;
  setInterval(() => {
    loading.value = false
  }, 700)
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
      fixed-header
  >
    <!--    filter-->
    <template v-slot:top>
      <v-sheet class="d-flex flex-row align-center pa-2">
        <v-sheet width="220" class="mr-2">
          <v-select
              variant="outlined"
              label="ប្រភេទគ្រឿង"
              chips
              hide-details
              density="compact"
              :items="jewelryTypeFrom"
              class="text-caption font-weight-bold"
          >

          </v-select>
        </v-sheet>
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
            :loading="loading"
            @click="onSearch"
        >
        </v-btn>
        <v-spacer></v-spacer>
        <div>សរុបចំនួន៖ &nbsp; <b class="text-body-1 font-weight-bold text-indigo">{{ 10 }}</b></div>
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
    <template v-slot:item.type="{value}">
      <v-chip
          class="font-weight-bold"
          :color="getTypeColor(value)"
      >
        {{
          value === 'FIXING' ? 'គ្រឿងជួសជុល'
              : value === 'ASSEMBLY' ? 'គ្រឿងចាក់'
                  : value
        }}
      </v-chip>
    </template>
    <template v-slot:item.date="{value}">
      <div class="text-caption">{{ useDateFormat((value), 'DD/MMM/YYYY').value }}</div>
      <span class="font-weight-bold">{{ useTimeAgo(value).value }}</span>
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
          label
          variant="flat"
          :color="item.materialCode === 'S' ? 'grey' : 'warning' "
          class="font-weight-bold"
          :text="item.materialCode +'-'+item.netLevel+'%'"
      >
      </v-chip>
    </template>
    <template v-slot:item.action="{item}">
      <v-dialog
          persistent
          width="auto"
      >
        <template v-slot:activator="{props}">
          <v-btn
              variant="flat"
              text="ជ្រើសរើស"
              color="indigo"
              append-icon="mdi-text-box-plus-outline"
              v-bind="props"
              :disabled="isPicked(item)"
          ></v-btn>
        </template>
        <template v-slot:default="{isActive}">
          <v-card width="350">
            <v-card-title
                v-text="item.code"
                class="text-body-2"
            ></v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-4">
              <v-row dense>
                <v-col>
                  <v-text-field
                      variant="outlined"
                      density="compact"
                      label="ទម្ងន់ដើម(មុនយកឲ្យជាង)"
                      readonly
                      v-model="item.weightInit"
                  ></v-text-field>
                </v-col>
                <v-col>
                  <v-text-field
                      variant="outlined"
                      density="compact"
                      label="ទម្ងន់ផ្នែកសល់"
                      class="text-error font-weight-bold"
                      v-model="item.weightSpare"
                      readonly
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-text-field
                  variant="outlined"
                  density="compact"
                  label="ទម្ងន់យកទៅឲ្យជាង"
                  type="number"
                  hide-spin-buttons
                  v-model="item.weightJeweller"
                  @update:model-value="arg => {
                    item.weightSpare = item.weightInit - item.weightJeweller
                  }"
              ></v-text-field>
              <v-textarea
                  label="ចំណាំ"
                  variant="outlined"
                  density="compact"
                  rows="2"
                  hide-details
                  v-model="item.notes[0].description"
              >

              </v-textarea>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
              <v-btn
                  variant="text"
                  text="close"
                  color="error"
                  @click="arg => {
                    isActive.value = false;
                  }"
              >
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn
                  variant="elevated"
                  text="submit"
                  color="indigo"
                  :disabled="item.weightJeweller <= 0 || item.weightJeweller > item.weightInit"
                  @click="arg => {
                    isActive.value = false;
                    selected(item);
                  }"
              ></v-btn>
            </v-card-actions>
          </v-card>
        </template>

      </v-dialog>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>