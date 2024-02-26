<script setup lang="ts">

import {useDateFormat, useTimeAgo} from "@vueuse/core";
import type {Pagination} from "~/utils/PaginatedData";

const staffMap = await useStaff().map();
const filter = useState('entryFilter');

const headers = ref(
    [
      {title: 'Nº', align: 'start', sortable: false, key: 'index'},
      {title: 'លេខសំគាល់', key: 'id', align: 'start'},
      {title: 'អ្នកបង្កើត', key: 'created_by', align: 'center'},
      {title: 'កាលបរិច្ឆេទ', key: 'created_at', align: 'center'},
      {title: 'ផ្តល់ទៅអោយ', key: 'jewellerId', align: 'center'},
      {title: 'រូបភាព', key: 'photos', align: 'center', sortable: false},
      {title: 'វត្ថុធាតុដើម', key: 'material', align: 'center', sortable: false},
      {title: 'ទម្ងន់កញ្ចប់', key: 'weight', align: 'start', sortable: false},
      {title: 'ស្ថានភាព', key: 'status', align: 'center', sortable: false},
      {title: '', key: 'action', align: 'end', sortable: false},
    ]
);
const itemsPerPage = ref(25);
const serverPagination = ref<Pagination | {}>({});
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const loading = ref(false);
const loadItems = async () => {
  loading.value = true;
  const {records, pagination, summary} = await useEntry().list(filter.value || {})
  if (records) {
    serverItems.value = records;
  }
  if (serverPagination) {
    serverPagination.value = pagination;
  }
  if (summary) {
    serverSummary.value = summary;
  }
  loading.value = false;
}
const entryCategoryMap = await useEntryCategory().map();
const selectedItem = ref(null);
const dialogAccessory = ref(false);
const dialogReturn = ref(false);
const dialogSwipe = ref(false);
const dialogRemove = ref(false);
const dialogClose = ref(false);
const dialogSpare = ref(false);
const dialogAddWeightItem = ref(false);
const dialogNote = ref(false);
const onDialogAccessory = (item: any) => {
  selectedItem.value = item;
  dialogAccessory.value = true;
}
const onDialogReturn = (item: any) => {
  selectedItem.value = item;
  dialogReturn.value = true;
}
const onDialogSwipe = (item: any) => {
  selectedItem.value = item;
  dialogSwipe.value = true;
}
const onDialogRemove = (item: any) => {
  selectedItem.value = item;
  dialogRemove.value = true;
}
const onDialogClose = (item: any) => {
  selectedItem.value = item;
  dialogClose.value = true;
}
const onDialogSpare = (item: any) => {
  selectedItem.value = item;
  dialogSpare.value = true;
}
const onDialogAddWeightItem = (item: any) => {
  selectedItem.value = item;
  dialogAddWeightItem.value = true;
}
const onDialogNote = (item: any) => {
  selectedItem.value = item;
  dialogNote.value = true;
}
watchEffect(() => {
  if (filter.value) {
    loadItems();
  }
});
const getTotalProgress = (finished: number, total: number) => {
  return (finished / total) * 100;
}
const progressColor = (percent: number) => {
  if (percent < 40) {
    return 'error';
  }
  if (percent < 55) {
    return 'warning'
  }
  if (percent < 80) {
    return 'orange-lighten-2';
  }
  return 'green'
};

</script>

<template>
  <div>
    <v-data-table-server
        hover
        fixed-header
        fixed-footer
        :headers="headers"
        :items="serverItems"
        :loading="loading"
        :height="$vuetify.display.height-190"
        :itemsPerPage="itemsPerPage"
        :itemsLength="serverPagination.totalRecord || 0"
    >
      <!--      @update:options="loadItems"-->
      <template v-slot:item.index="{index}">
        {{ index + 1 }}.
      </template>
      <template v-slot:item.id="{item}">
        <span>{{ item.entryNumber }}</span>
        <v-chip
            class="font-weight-bold"
            :color="entryCategoryMap[item.categoryId].color"
            :append-icon="entryCategoryMap[item.categoryId].icon"
            variant="tonal"
            size="small"
        >{{ entryCategoryMap[item.categoryId].title }}
        </v-chip>
      </template>
      <template v-slot:item.created_at="{item}">
        {{ useDateFormat(item.createdAt, 'DD/MMM/YYYY hh:mm a').value }}
        <span><br></span>
        <strong>
          {{ useTimeAgo(item.createdAt).value }}
        </strong>
      </template>
      <template v-slot:item.created_by="{item}">
        <div class="d-flex align-center justify-center">
          <UtilUser
              :first-name="item.createdByProfile?.firstname"
              :last-name="item.createdByProfile?.lastname"
              :avatar-url="item.createdByProfile?.coverbackground"
          />
        </div>
      </template>
      <template v-slot:item.photos="{item}">
        <div class="d-flex justify-center pa-1">
          <UtilPhotos
              :src="item.photoUrls.split(';')"
          />
        </div>

      </template>
      <template v-slot:item.jewellerId="{item}">
        <div class="d-flex align-center justify-center">
          <UtilUser
              :first-name="staffMap[item.jewellerId]?.name"
              :last-name="`${staffMap[item.jewellerId]?.nickname ? '('+ staffMap[item.jewellerId].nickname + ')' : ''}`"
              :avatar-url="staffMap[item.jewellerId]?.avatarUrl"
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
              <v-card-title class="text-body-2">{{ item.entryNumber }}</v-card-title>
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
      <template v-slot:item.material="{item}">
        <UtilMaterialView
            v-if="entryCategoryMap[item.categoryId]?.isMaterialStrict"
            :code="item.materialCode"
            :level="item.netLevel"
        />
        <span v-else>N/A</span>
      </template>
      <template v-slot:item.weight="{item}">
        <EntryWeight
            :init="item.weightInit"
            :spare="item.weightSpare"
            :added="item.weightAdded"
            :jeweller="item.weightJeweller"
            :remaining="item.weightRemaining"
            :update="item.weightUpdate"
            :is-balance="false"
        />
      </template>
      <template v-slot:item.status="{item}">
        <div>
          <v-progress-linear
              :color="progressColor(getTotalProgress(item.totalProgress, item.totalCount))"
              :model-value="getTotalProgress(item.totalProgress, item.totalCount)"
          ></v-progress-linear>
          ({{ item.totalProgress + '/' + item.totalCount }})
        </div>
      </template>
      <template v-slot:item.action="{item}">
        <v-menu location="left">
          <template v-slot:activator="{props}">
            <v-btn
                icon="mdi-more"
                variant="text"
                v-bind="props"
            ></v-btn>
          </template>
          <template v-slot:default>
            <v-list
                class="pa-0"
                density="comfortable"
            >
              <v-list-item
                  class="text-body-2 font-weight-bold"
                  @click="onDialogNote(item)"
              >
                <template #prepend>
                  តារាងចំណាំ
                </template>
                <template #append>
                  <v-icon>mdi-swap-vertical-variant</v-icon>
                </template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item
                  class="text-body-2 font-weight-bold"
                  @click="onDialogAccessory(item)"
              >
                <template #prepend>
                  បន្ថែម/ទទួល គ្រឿងលើកញ្ចប់
                </template>
                <template #append>
                  <v-icon>mdi-swap-vertical-circle</v-icon>
                </template>
              </v-list-item>
              <!--              <v-divider></v-divider>-->
              <!--              <v-list-item-->
              <!--                  class="text-body-2 font-weight-bold"-->
              <!--                  @click="onDialogSwipe(item)"-->
              <!--              >-->
              <!--                <template #prepend>-->
              <!--                  ផ្លាស់ប្តូរគ្រឿង-->
              <!--                </template>-->
              <!--                <template #append>-->
              <!--                  <v-icon>mdi-transfer</v-icon>-->
              <!--                </template>-->
              <!--              </v-list-item>-->
              <v-divider></v-divider>
              <v-list-item
                  class="text-body-2 font-weight-bold"
                  @click="onDialogRemove(item)"
              >
                <template #prepend>
                  ដកគ្រឿងចេញ
                </template>
                <template #append>
                  <v-icon>mdi-transfer</v-icon>
                </template>
              </v-list-item>

              <v-divider></v-divider>
              <v-list-item
                  class="text-body-2 font-weight-bold"
                  @click="onDialogAddWeightItem(item)"
                  :disabled="item.isClosable"
              >
                <template #prepend>
                  បន្ថែមទម្ងន់គ្រឿងលើកញ្ចប់
                </template>
                <template #append>
                  <v-icon>mdi-tooltip-check-outline</v-icon>
                </template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item
                  class="text-body-2 font-weight-bold"
                  @click="onDialogSpare(item)"
              >
                <template #prepend>
                  គ្រឿងផ្នែកសល់
                </template>
                <template #append>
                  <v-icon>mdi-text-box-minus-outline</v-icon>
                </template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item
                  class="text-body-2 font-weight-bold"
                  @click="onDialogClose(item)"
                  :disabled="!item.isClosable"
              >
                <template #prepend>
                  បញ្ចប់បញ្ជី
                </template>
                <template #append>
                  <v-icon>mdi-tooltip-check-outline</v-icon>
                </template>
              </v-list-item>
            </v-list>
          </template>
        </v-menu>
      </template>

      <template v-slot:no-data>
        <div class="text-capitalize text-error font-weight-light">ទិន្នន័យរកមិនឃើញ!</div>
      </template>
      <template v-slot:footer.prepend>
        <v-divider class="mb-2"></v-divider>
      </template>
    </v-data-table-server>
    <div>
      <v-dialog
          v-model="dialogAccessory"
          width="auto"
          persistent
          no-click-animation
      >
        <EntryAccessory
            :item="selectedItem"
            @close="dialogAccessory=false"
        />
      </v-dialog>
      <v-dialog
          v-model="dialogReturn"
          width="auto"
          persistent
          no-click-animation
      >
        <EntryReturnMaterial
            :item="selectedItem"
            @close="dialogReturn=false"
        />
      </v-dialog>
      <v-dialog
          width="auto"
          v-model="dialogSwipe"
          persistent
      >
        <EntrySwipe/>
      </v-dialog>
      <v-dialog
          v-model="dialogRemove"
          width="auto"
          persistent
      >
        <EntryDetailUpsert
            :item="selectedItem"
            @close="dialogRemove=false"
        />
      </v-dialog>
      <v-dialog
          v-model="dialogSpare"
          width="auto"
          persistent
      >
        <EntrySpare
            :item="selectedItem"
            @close="dialogSpare = false"
        />
      </v-dialog>
      <v-dialog
          v-model="dialogClose"
          fullscreen
          persistent
          scrim="false"
      >
        <EntryClose
            :item="selectedItem"
            @close="dialogClose=false"
        />
      </v-dialog>
      <v-dialog
          v-model="dialogAddWeightItem"
          width="auto"
          persistent
      >
        <EntryAddWeightByItem
            :item="selectedItem"
            @close="args => {
              dialogAddWeightItem = false;

            }"
        />
      </v-dialog>
      <v-dialog
        v-model="dialogNote"
        width="auto"
        persistent
      >
        <EntryNote
            :item="selectedItem"
            @close="dialogNote = false"
        />
      </v-dialog>
    </div>
  </div>
</template>

<style scoped>

</style>