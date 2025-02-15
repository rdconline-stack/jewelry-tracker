<script
    setup
    lang="ts"
>

import type {Action} from "~/types/action";
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import EntryAccessory from "./Accessory/index.vue";
import EntryFormUpsertJeweller from "./Form/UpsertJeweller.vue";
import EntrySpare from "./Spare/index.vue";
import UtilAskToDelete from "../Util/AskToDelete.vue";
import PrintEntry from "../Print/Entry.vue";
import {UtilTransactionNote} from "#components";

const filter = ref<any>({});
const loading = ref(false);
const overloading = ref(false);
const emit = defineEmits(['viewDetail'])

const headers = ref<Header[]>(
    [
      {
        title: $t('index'),
        align: 'start',
        sortable: false,
        key: 'index'
      },
      {
        title: $t('entryNumber'),
        sortable: false,
        key: 'id',
        align: 'start'
      },
      {
        title: $t('createdBy'),
        key: 'createdBy',
        align: 'start',
        sortable: false,
      },

      {
        title: $t('jeweller'),
        key: 'jewellerIds',
        align: 'end',
        sortable: false,
      },
      {
        title: $t('photo'),
        key: 'photoUrls',
        align: 'center',
        sortable: false
      },
      {
        title: $t('material'),
        key: 'materialCode',
        align: 'center',
        sortable: false
      },
      {
        title: $t('weight'),
        key: 'weightInit',
        align: 'start',
        sortable: false
      },
      {
        title: $t('progressQty'),
        key: 'totalProgress',
        align: 'center',
        sortable: false,
      },
      {
        title: $t('status'),
        key: 'status',
        align: 'center',
        sortable: true,
      },
      {
        title: $t('createdAt'),
        key: 'createdAt',
        align: 'start',
        sortable: false,
      },
      {
        title: '',
        key: 'action',
        align: 'end',
        sortable: false
      },

    ]
);
const itemsPerPage = ref(25);
const serverPagination = ref<Pagination | any>({});
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const selectedItem = ref<any>();

const statusMap = useState<any>('entryStatusMap');

const dialogComponent = shallowRef();
const dialog = ref(false);
const dynamicPropsAndEvents = shallowRef<any>({
  props: {},
  events: {}
});
const actions: Action[] = [

  {
    title: $t('detail'),
    icon: 'mdi-printer',
    enableState: 'id',
    onChange(item: any) {
      dynamicPropsAndEvents.value = {
        props: {item},
        events: {close: closeDialog}
      }
      dialogComponent.value = PrintEntry;
      dialog.value = true;
    }
  },
  {
    title: $t('table') + ' ' + $t('remark'),
    icon: 'mdi-swap-vertical-variant',
    enableState: 'id',
    onChange(item: any) {
      dialogComponent.value = UtilTransactionNote;
      selectedItem.value = item
      overloading.value = true;
      dynamicPropsAndEvents.value = {
        props: {
          serviceId: item.id,
          serviceType: 'entry',
          minusHeight: 350
        },
        events: {close: closeDialog}
      }
      overloading.value = false;
      dialog.value = true;
    }
  },
  {
    title: `${$t('add')} | ${$t('return')} ${$t('weight')}`,
    icon: 'mdi-swap-vertical-circle',
    disableState: 'isClosed',
    coverState: 'isClosed',
    onChange(item: any) {
      dynamicPropsAndEvents.value = {
        props: {item},
        events: {close: closeDialog}
      }
      dialogComponent.value = EntryAccessory;
      dialog.value = true;
    }
  },
  {
    title: `${$t('set')} ${$t('jeweller')}  ${$t('entry')}`,
    icon: 'mdi-account-multiple',
    disableState: 'isClosed',
    coverState: 'isClosed',
    onChange(item: any) {
      dynamicPropsAndEvents.value = {
        props: {entry: item},
        events: {close: closeDialog}
      }
      dialogComponent.value = EntryFormUpsertJeweller;
      dialog.value = true;
    }
  },
  {
    title: $t('edit'),
    icon: 'mdi-transit-connection-horizontal',
    enableState: 'isDeletable',
    coverState: 'isClosed',
    onChange(item: any) {
      navigateTo({
        name: 'entry-edit-id',
        params: {id: item.id}
      })
    }
  },
  {
    title: $t('spareEntry'),
    icon: 'mdi-text-box-minus-outline',
    disableState: 'isClosed',
    coverState: 'isClosed',
    onChange(item: any) {
      dynamicPropsAndEvents.value = {
        props: {item},
        events: {close: closeDialog}
      }
      dialogComponent.value = EntrySpare;
      dialog.value = true;
    }
  },
  {
    title: $t('closeEntry'),
    icon: 'mdi-tooltip-check-outline',
    enableState: 'isClosable',
    coverState: 'isClosed',
    onChange(item: any) {
      navigateTo({
        name: 'entry-close-id',
        params: {
          id: item.id
        }
      })
    }
  },
  {
    title: $t('reviewClosedEntry'),
    icon: 'mdi-tooltip-check-outline',
    coverState: 'isClosable',
    showState: 'isClosed',
    enableState: 'isClosed',
    onChange(item: any) {
      selectedItem.value = item
      dynamicPropsAndEvents.value = {
        props: {text: `${$t('areYouSure')} ${$t('return')} ? ${item.entryNumber}`},
        events: {disprove: closeDialog, confirm: cancelClosedEntry}
      }
      dialogComponent.value = UtilAskToDelete;
      dialog.value = true;
    }
  },
  {
    title: $t('gem'),
    icon: 'mdi-diamond',
    disable: (item: any) => {
      return item.stage?.toLowerCase() !== 'setting'
    },
    onChange(item: any) {
      navigateTo({
        name: 'entry-gem-id',
        params: {
          id: item.id
        }
      })
    }
  }
];

const dateState = ref<'createdAt' | 'closableAt' | 'closedAt'>('createdAt');

const closeDialog = (event: any) => {
  dialog.value = false;
  if (event) {
    fetchServerItems();
  }
}
const getTotalProgress = (finished: number, total: number) => {
  return (finished / total) * 100;
}
const fetchServerItems = async () => {
  loading.value = true;
  const {records, pagination, summary} = await useEntry().list({...(filter.value || {})})
  if (records) {
    const categoryMap = await useEntryCategory().map();
    serverItems.value = (records || []).map((rc: any) => {
      rc.stage = categoryMap.value[rc.categoryId]?.stage;
      return rc;
    });
  }
  if (serverPagination) {
    serverPagination.value = pagination;
    itemsPerPage.value = serverPagination.value?.limit || itemsPerPage.value;
  }
  if (summary) {
    serverSummary.value = summary;
  }
  loading.value = false;
}
const cancelClosedEntry = async () => {
  const data = await useEntry().toggleCloseProgress({
    entryId: selectedItem.value.id,
    isClosed: false,
  });
  if (data) {
    dialog.value = false
    await fetchServerItems();
  }
}
const handlerPagination = (event: any) => {
  filter.value = {...filter.value, ...useUtil().handlePageChange(event, filter.value)};
  fetchServerItems();
}
const onFilter = (event: any) => {
  filter.value = event;
  fetchServerItems();
}

const cellClass = (cell: any) => {
  return cell.column.key === 'status' ? {class: `bg-${statusMap.value[cell.item.status].color}-lighten-1`} : ''
}


defineExpose({
  fetchServerItems
});
onMounted(() => {
  useStone().listShape();
  useStone().list();
  useStone().listSizeChart();
})
</script>

<template>
  <v-data-table-server
      hover
      fixed-header
      fixed-footer
      :headers="headers"
      :items="serverItems"
      :loading="loading"
      :height="$vuetify.display.height-249"
      :itemsPerPage="itemsPerPage"
      :itemsLength="serverPagination.totalRecord || 0"
      :itemsPerPageText="$t('itemsPerPageText')"
      @update:itemsPerPage="handlerPagination({limit: $event})"
      @update:page="handlerPagination({page: $event})"
      @update:sortBy="handlerPagination({sortBy: $event})"
      :cell-props="cellClass"
  >
    <template #top>
      <EntryFilterEntry
          @search="onFilter"
          v-model:loading="loading"
      />
      <v-divider/>
    </template>
    <template #loading>
      <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
    </template>
    <!--      @update:options="fetchServerItems"-->
    <template #item.id="{item}">
      <div class="d-flex flex-column align-start ga-2 ">
        <v-badge
            floating
            color="primary"
            v-model="item.isClosed"
            icon="mdi-check-all"
        >
          <a
              href="#"
              @click="emit('viewDetail', item.entryNumber)"
              class="font-weight-bold"
          >{{ item.entryNumber }}</a>
        </v-badge>

        <LabelCategory
            :id="item.categoryId"
            size="small"
        />
      </div>
    </template>
    <template #item.jewellerIds="{value}">
      <v-sheet
          rounded
          border="dashed thin"
          min-width="120"
          max-width="300"
          :class="['pa-2']"
      >
        <div
            class="d-flex flex-row align-center "
            v-if="value?.length > 0"
        >
          <template
              v-for="jewelerId in value"
              :key="jewelerId"
          >
            <LogicStaff
                v-if="value.length > 0"
                :id="jewelerId"
                #default="{avatarUrl, fullName}"
            >
              <v-avatar
                  class="border"
                  v-tooltip="fullName"
                  style="margin-right: -10px"
                  :image="avatarUrl"
              >
                <UtilImage
                    v-if="avatarUrl"
                    :src="avatarUrl"
                />
                <v-icon
                    icon="mdi-account"
                    v-if="!avatarUrl"
                />
              </v-avatar>
            </LogicStaff>
          </template>
        </div>
        <div
            v-else
            class="py-2 text-start text-error"
        >
          {{ $t('notSetYet') + $t('jeweler') }}
        </div>
      </v-sheet>
      <!--				<div class="d-flex justify-end" v-if="value && value.length">-->
      <!--					<LabelStaff :staffs="value"/>-->
      <!--				</div>-->
    </template>

    <template #header.createdAt>
      <v-responsive
          width="170"
          class="pa-2 text-caption"
      >
        <EntryUtilDateView v-model:state="dateState"/>
      </v-responsive>
    </template>
    <template #item.createdAt="{item}">
      <EntryUtilDateTime
          :item
          :state="dateState"
      />
    </template>

    <template #item.createdBy="{item}">
      <UtilUser
          :fullname="item.createdByProfile?.fullName || ''"
          :avatar-url="item.createdByProfile?.avatarUrl || ''"
      />
    </template>
    <template #item.photoUrls="{value}">
      <div class="d-flex justify-center pa-1">
        <UtilPhotos
            v-if="value"
            :src="value"
        />
      </div>

    </template>
    <template #item.materialCode="{item}">
      <v-sheet
          width="150"
          class="d-flex flex-wrap"
      >
        <UtilMaterialView
            v-for="mt in item.materials"
            :code="mt.materialCode"
            :level="mt.netLevel"
        />
      </v-sheet>
    </template>
    <template #item.weightInit="{item}">
      <EntryWeight
          v-bind="item"
          class="my-1"
      />
    </template>
    <template #item.totalProgress="{item}">
      <v-hover #="{isHovering, props}">
        <v-sheet
            rounded
            :border="!!isHovering"
            v-bind="props"
            class="cursor-pointer py-2"
            @click="$emit('viewDetail', item.entryNumber)"
        >
          <LogicProgressColor
              v-slot="{color}"
              :percent="getTotalProgress(item.totalProgress, item.totalCount)"
          >
            <v-progress-circular
                :rotate="360"
                :size="70"
                :width="10"
                :color="color"
                :model-value="getTotalProgress(item.totalProgress, item.totalCount)"
            >
              <template #default>
                {{ item.totalProgress }}/{{ item.totalCount }}
              </template>
            </v-progress-circular>
          </LogicProgressColor>
        </v-sheet>
      </v-hover>
    </template>

    <template #item.status="{value}">
      <EntryUtilEntryStatus
          :status="value"
      />
    </template>

    <template #item.action="{item}">
      <UtilActions
          :item="item"
          :lists="actions"
      >
      </UtilActions>
    </template>

    <template #no-data>
      <UtilEmpty
          :title="$t('noData')"
      />
    </template>
    <template #footer.prepend>
      <div><b class="text-warning">*{{ $t('note') }}:</b> {{ $t('closableNote') }}</div>
      <v-spacer></v-spacer>
    </template>
  </v-data-table-server>
  <v-dialog
      v-model="dialog"
      width="auto"
      persistent
      no-click-animation
  >
    <component
        :is="dialogComponent"
        v-bind="dynamicPropsAndEvents.props"
        v-on="dynamicPropsAndEvents.events"
    >
      <template #entry>
        <div
            class="pl-5 text-error"
            v-if="selectedItem"
        >
          <v-icon icon="mdi-timetable"/>
          {{ selectedItem.entryNumber }}
        </div>
      </template>
    </component>
  </v-dialog>
  <v-overlay
      :model-value="overloading"
      class="align-center justify-center"
  >
    <v-progress-circular
        color="primary"
        size="64"
        indeterminate
    ></v-progress-circular>
  </v-overlay>
</template>

<style scoped>

</style>