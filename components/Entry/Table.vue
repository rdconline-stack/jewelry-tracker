<script setup lang="js">
import {useDateFormat, useTimeAgo} from "@vueuse/core";

const entry = useFetch('/api/entry');
const userMap = useUser();
onMounted(() => {
  console.log(userMap[2].firstName);
})
const FakeAPI = {
  async fetch({page, itemsPerPage, sortBy, search}) {
    return new Promise(resolve => {
      setTimeout(() => {
        const start = (page - 1) * itemsPerPage
        const end = start + itemsPerPage
        const items = entry.data.value.slice().filter(item => {


          return true
        })

        if (sortBy.length) {
          const sortKey = sortBy[0].key
          const sortOrder = sortBy[0].order
          items.sort((a, b) => {
            const aValue = a[sortKey]
            const bValue = b[sortKey]
            return sortOrder === 'desc' ? bValue - aValue : aValue - bValue
          })
        }

        const paginated = items.slice(start, end)

        resolve({items: paginated, total: items.length})
      }, 500)
    })
  },
}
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
      {title: 'ពត៏មានគ្រឿង', key: 'detail', align: 'end', sortable: false},
      {title: '', key: 'action', align: 'end', sortable: false},
    ]
);
const itemsPerPage = ref(15);
const serverItems = ref([]);
const loading = ref(true);
const totalItems = ref(0);
const loadItems = ({page, itemsPerPage, sortBy}) => {
  loading.value = true;
  FakeAPI.fetch({page, itemsPerPage, sortBy}).then(
      ({items, total}) => {
        serverItems.value = items
        totalItems.value = total
        loading.value = false
      }
  )
}
</script>

<template>
  <v-data-table-server
      fixed-header=""
      fixed-footer=""
      v-model:items-per-page="itemsPerPage"
      :headers="headers"
      :items-length="totalItems"
      :items="serverItems"
      :loading="loading"
      @update:options="loadItems"
      :height="$vuetify.display.height-190"
  >
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.created_at="{item}">
      {{ useDateFormat(item.created_at, 'DD/MMM/YYYY').value }}
      <span><br></span>
      {{ useTimeAgo(item.created_at).value }}
    </template>
    <template v-slot:item.created_by="{item}">
      <div class="d-flex align-center justify-center">
        <UtilUser
            :first-name="userMap[item.created_by].firstName"
            :last-name="userMap[item.created_by].lastName"
            :avatar-url="userMap[item.created_by].avatarUrl"
        />
      </div>
    </template>
    <template v-slot:item.photos="{item}">
      <div class="d-flex justify-center pa-1">

        <UtilPhotos
            :src="item.avatar_urls"
        />
      </div>

    </template>
    <template v-slot:item.send_to="{item}">
      <div class="d-flex align-center justify-center">
        <UtilUser
            :first-name="userMap[item.send_to].firstName"
            :last-name="userMap[item.send_to].lastName"
            :avatar-url="userMap[item.send_to].avatarUrl"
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
            <v-card-title class="text-body-2">{{item.id}}</v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-1">
              <EntryItemDetail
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