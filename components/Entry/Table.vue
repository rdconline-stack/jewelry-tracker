<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";

const userMap = useUser();
const filter = useState('entryFilter');

const headers = ref(
    [
      {
        title: 'Nº',
        align: 'start',
        sortable: false,
        key: 'index',
      },
      {title: 'ID', key: 'id', align: 'start'},
      {title: 'អ្នកបង្កើត', key: 'created_by', align: 'center'},
      {title: 'កាលបរិច្ឆេទ', key: 'created_at', align: 'center'},
      {title: 'ផ្តល់ទៅអោយ', key: 'send_to', align: 'center'},
      {title: 'រូបភាព', key: 'photos', align: 'center', sortable: false},
      {title: 'ពត៏មានគ្រឿង', key: 'detail', align: 'center', sortable: false},
      {title: '', key: 'action', align: 'end', sortable: false},
    ]
);
const itemsPerPage = ref(25);
const serverItems = ref<any[]>([]);
const loading = ref(false);
const loadItems = async () => {
  loading.value = true;
  const {data} = await useFetch('/api/entry', {
    method: 'GET',
    params: (filter.value || {})
  });
  if (data.value)
    serverItems.value = data.value;
  console.log(serverItems)
  loading.value = false;
}
watchEffect(() => {
  if (filter.value) {
    loadItems();
  }
})
</script>

<template>
  <v-data-table-server
      fixed-header
      fixed-footer
      :headers="headers"
      :items="serverItems"
      :loading="loading"
      :height="$vuetify.display.height-190"
      :itemsPerPage="itemsPerPage"
      :itemsLength="serverItems.length"
  >
    <!--      @update:options="loadItems"-->
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.created_at="{item}">
      {{ useDateFormat(item.createdAt, 'DD/MMM/YYYY').value }}
      <span><br></span>
      {{ useTimeAgo(item.createdAt).value }}
    </template>
    <template v-slot:item.created_by="{item}">
      <div class="d-flex align-center justify-center">
        <UtilUser
            :first-name="userMap[item.createdBy].firstName"
            :last-name="userMap[item.createdBy].lastName"
            :avatar-url="userMap[item.createdBy].avatarUrl"
        />
      </div>
    </template>
    <template v-slot:item.photos="{item}">
      <div class="d-flex justify-center pa-1">
        <UtilPhotos
            :src="item.photos"
        />
      </div>

    </template>
    <template v-slot:item.send_to="{item}">
      <div class="d-flex align-center justify-center">
        <UtilUser
            :first-name="userMap[item.receivedBy].firstName"
            :last-name="userMap[item.receivedBy].lastName"
            :avatar-url="userMap[item.receivedBy].avatarUrl"
        />
      </div>
    </template>
    <template v-slot:item.detail="{item}">
            <v-dialog width="auto">
              <template v-slot:activator="{props}">
                <v-btn
                    variant="text"
                    append-icon="mdi-information-variant"
                    v-bind="props"
                >
                  Detail
                </v-btn>
              </template>
              <template v-slot:default="{isActive}">
                <v-card width="1000">
                  <v-card-title class="text-body-2">{{ item.id }}</v-card-title>
                  <v-divider></v-divider>
                  <v-card-text class="pa-1">
                    <JewelryDetailByEntry
                        :items="item"
                        :height="550"
                    />
                  </v-card-text>
                  <v-divider></v-divider>
                  <v-card-actions>
                    <v-btn
                        @click="()=>{
                              isActive.value = false
                            }"
                        variant="text"
                        color="warning"
                        text="close"
                    ></v-btn>
                  </v-card-actions>
                </v-card>
              </template>
            </v-dialog>
    </template>
    <template v-slot:item.action="{item}">
      <v-btn icon="mdi-dots-vertical" variant="text"></v-btn>
    </template>
    <template v-slot:no-data>
      <div class="text-capitalize text-error font-weight-light">ទិន្នន័យរកមិនឃើញ!</div>
    </template>
    <template v-slot:footer.prepend>
      <v-divider class="mb-2"></v-divider>
    </template>
  </v-data-table-server>
</template>

<style scoped>

</style>