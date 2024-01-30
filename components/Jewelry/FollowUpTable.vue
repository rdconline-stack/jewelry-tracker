<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";

const status = ref<string[]>(["Any", "Progress", "Done"]);
const filter = ref({
  status: null,
  receiver: null,
  search: null,
});

const serverItems = ref<any>([]);
const loading = ref(false);
const totalItems = ref(0);
const itemsPerPage = ref(15);
const userMap = useUser();
const dialogReturn = ref(false);
const selectedItem = ref<any>();
const headers = ref([
  {
    title: 'Nº',
    align: 'center',
    sortable: false,
    key: 'index',
    width: 40
  },

  {
    title: 'STATUS',
    align: 'center',
    key: 'status',
    value: 'status',
    sortable: true,
  },
  {
    title: 'កាលបរិច្ឆេទ',
    align: 'center',
    key: 'dated',
    value: 'createdAt',
    sortable: true,
  },
  {
    title: 'នៅជាង',
    align: 'center',
    key: 'createdBy',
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
    title: 'ទម្ងន់',
    align: 'start',
    key: 'weight',
    sortable: false,
    width: 200,
  },
  {
    title: '...',
    align: 'end',
    key: 'action',
    sortable: false,
  },

])

const getFetchData = async () => {
  loading.value = true;
  const {data} = await useFetch('/api/jewelry', {
    method: 'GET',
  });
  serverItems.value = data.value;
  loading.value = false
}

function onReturn(item: any) {
  dialogReturn.value = true;
  selectedItem.value = item;
}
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
    <template v-slot:top>
      <div class="pa-3 d-flex">
        <v-sheet width="200">
          <v-select
              variant="outlined"
              density="comfortable"
              label="Status"
              :items="status"
              hide-details
              v-model="filter.status"
          >

          </v-select>
        </v-sheet>
        <v-sheet width="250" class="px-2">
          <UtilPickedUser
              :label="'ជាង'"
              @selected="args => {
            filter.receiver = args;
          }"
          />
        </v-sheet>
        <v-sheet width="250">
          <v-text-field
              v-model="filter.search"
              variant="outlined"
              density="comfortable"
              label="Search"
              placeholder="Anything"
              hide-details
              clearable=""
          ></v-text-field>
        </v-sheet>
        <v-sheet class="px-2">
          <v-btn
              icon="mdi-magnify"
              :loading="loading"
              @click="()=>{
            getFetchData();
          }"
          ></v-btn>
        </v-sheet>
      </div>
      <v-divider></v-divider>
    </template>
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.status="{value}">
      <v-chip
          v-if="value === 'pending'"
          append-icon="mdi-account-clock-outline"
          color="warning"
          text="នៅជាង"
      ></v-chip>
      <v-chip
          v-if="value === 'done'"
          append-icon="mdi-check-circle-outline"
          color="success"
          text="រួចរាល់"
      ></v-chip>
    </template>
    <template v-slot:item.dated="{value}">
      <div>
        <strong>{{ useDateFormat(value, 'DD/MMM/YYYY | hh:mm A').value }}</strong>
        <div class="text-body-2">
          {{ useDateFormat(value, 'ddd') }}
          {{ useTimeAgo(value).value }}
        </div>
      </div>
    </template>
    <template v-slot:item.createdBy={item}>
      <div class="d-flex align-center justify-center">
        <UtilUser
            :first-name="userMap[item.createdBy].firstName"
            :last-name="userMap[item.createdBy].lastName"
            :avatar-url="userMap[item.createdBy].avatarUrl"
        />
      </div>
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
          label
          variant="flat"
          :color="item.materialCode === 'S' ? 'grey' : 'warning' "
          class="font-weight-bold"
          :text="item.materialCode +'-'+item.netLevel+'%'"
      >
      </v-chip>
    </template>
    <template v-slot:item.weight="{item}">
      {{item.weightInit}}
      <span  class="font-weight-bold" v-if="item.weightUpdate"> => {{item.weightUpdate}}</span>
    </template>
    <template v-slot:item.action="{item}">
      <v-menu>
        <template v-slot:activator="{props}">
          <v-btn
              variant="text"
              icon="mdi-dots-vertical"
              v-bind="props"
          >
          </v-btn>
        </template>
        <template #default>
          <v-list
              lines="one"
              density="default"
              class="pa-0"
              variant="text"
          >
            <v-list-item
                title="ទទួលត្រលប់"
                append-icon="mdi-arrow-down-circle"
                class="bg-success"
                @click="onReturn(item);"
            >
            </v-list-item>
            <v-list-item
                title="បង្កក់"
                append-icon="mdi-snowflake"
                class="bg-error"
            >
            </v-list-item>
          </v-list>
        </template>
      </v-menu>
    </template>


    <template v-slot:no-data>
      <div class="font-weight-bold text-error">
        Empty data! (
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
  <div>
    <v-dialog
      v-model="dialogReturn"
      width="auto"
      persistent
    >
      <EntryReturn
          :item="selectedItem"
          @close="args => {
            dialogReturn = false
          }"
      />
    </v-dialog>
  </div>
</template>

<style scoped>

</style>