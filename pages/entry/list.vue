<script
    setup
    lang="ts"
>

import type {Action} from "~/types/action";
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";
import {
  EntryAccessory,
  EntryCloseForm,
  EntryDeleted,
  EntryFilterDeep,
  EntryFormUpsertJeweller,
  EntrySpare,
  PrintEntry,
  UtilAskToDelete,
  UtilTransactionNote
} from "#components";


const filter = ref<any>({});
const loading = ref(false);
const overloading = ref(false);

const headers = ref<Header[]>(
    [
      {
        title: $t('index'),
        align: 'start',
        sortable: false,
        key: 'index',
        width: 25
      },
      {
        title: $t('entryNumber') + '/' + $t('cast'),
        sortable: false,
        key: 'id',
        align: 'start',
        width: 100
      },
      {
        title: $t('createdBy'),
        key: 'createdBy',
        align: 'center',
        sortable: false,
        width: 200
      },

      {
        title: $t('jeweller'),
        key: 'jewellerIds',
        align: 'center',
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
        sortable: false,
        minWidth: '100',
        maxWidth: '100'
      },
      {
        title: $t('weight'),
        key: 'weightInit',
        align: 'center',
        sortable: false
      },
      {
        title: $t('debris'),
        key: 'debrisPercent',
        align: 'center',
        sortable: false,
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
  // {
  // 	title: $t('edit'),
  // 	icon: 'mdi-transit-connection-horizontal',
  // 	enableState: 'isDeletable',
  // 	coverState: 'isClosed',
  // 	disable(item: any): boolean {
  // 		return true
  // 	},
  // 	onChange(item: any) {
  // 		navigateTo({
  // 			name: 'entry-edit-id',
  // 			params: {id: item.id}
  // 		})
  // 	}
  // },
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
      dynamicPropsAndEvents.value = {
        props: {item},
        events: {close: closeDialog}
      }
      dialogComponent.value = EntryCloseForm;
      dialog.value = true;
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
  // {
  // 	title: $t('gem'),
  // 	icon: 'mdi-diamond',
  // 	disable: (item: any) => {
  // 		return item.stage?.toLowerCase() !== 'setting'
  // 	},
  // 	onChange(item: any) {
  // 		navigateTo({
  // 			name: 'entry-gem-id',
  // 			params: {
  // 				id: item.id
  // 			}
  // 		})
  // 	}
  // },
  {
    title: $t('delete'),
    icon: 'mdi-delete-circle-outline',
    color: 'error',
    enableState: 'isDeletable',
    coverState: 'isClosed',
    onChange(item: any) {
      dialogComponent.value = EntryDeleted;
      dynamicPropsAndEvents.value = {
        props: {
          icon: 'mdi-delete-circle-outline',
          item: item,
        },
        events: {
          close: (isDeleted: boolean) => {
            if (isDeleted) {
              fetchServerItems()
            }
            dialog.value = false

          }
        }
      }
      dialog.value = true;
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
  filter.value = {...filter.value, ...event};
  fetchServerItems();
}

const routeState = useState('routeEntryState')
const cellClass = (cell: any) => {
  return cell.column.key === 'status' ? {class: `bg-${statusMap.value[cell.item.status].color}-lighten-1`} : ''
};
const routeByEntryId = (entryNumber: string) => {
  useRouter().push({
    name: 'entry-detail',
    query: {
      entryNumber: entryNumber,
      onlyMe: 'false'
    }
  })
  routeState.value = 'detail'
}
const deepFilter = () => {
  dialogComponent.value = EntryFilterDeep;
  dynamicPropsAndEvents.value = {
    events: {
      close: () => {
        dialog.value = false
      },
      search: (event: any) => {
        filter.value = {...filter.value, ...event};
        fetchServerItems();
        dialog.value = false;
      }
    },
    props: {
      filter: filter.value
    }
  }
  dialog.value = true;

}
const categoryMap = useState<any>('entryCategoryMap');
onMounted(() => {
  useStone().listStock()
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

      <div class="d-flex flex-row align-center justify-space-between pr-2">
        <EntryFilterEntry
            @search="onFilter"
            v-model:loading="loading"
        />
        <v-btn
            rounded
            variant="tonal"
            append-icon="mdi-filter-menu"
            @click="deepFilter"
        >{{ $t('deepFilter') }}
        </v-btn>
      </div>
      <v-divider/>
    </template>
    <template #loading>
      <UtilLoading/>
    </template>
    <!--      @update:options="fetchServerItems"-->

    <template #item.id="{item}">
      <div class="d-flex flex-column align-start ga-1">
        <a
            class="font-weight-bold"
        >{{ item.entryNumber }}</a>

        <LabelCategory
            :id="item.categoryId"
            size="small"
        />
        <div class="d-flex flex-row ga-1 text-caption align-center">
          <span v-if="item.reference">{{ item.reference }}</span>
        </div>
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
      <UtilUserCreatedByProfile
          :item="item.createdByProfile"
          :date="item.createdAt"
          :show-time-ago="true"
      />
    </template>
    <template #item.photoUrls="{value}">
      <div class="d-flex justify-center">
        <UtilPhotos
            v-if="value"
            :src="value"
        />
      </div>

    </template>

    <template #item.materialCode="{item}">
      <v-sheet
          border
          rounded
          class="d-flex flex-column overflow-y-auto border-dashed"
          height="90"
      >
        <v-sheet width="63">
          <UtilMaterialView
              v-for="mt in item.materials"
              size="small"
              :code="mt.materialCode"
              :level="mt.netLevel"
          />
        </v-sheet>

      </v-sheet>
    </template>

    <template #header.weightInit>
      <div>
        <div class="font-weight-bold text-indigo-accent-4">{{ $t('weight') + $t('entry') }}</div>
      </div>
    </template>
    <template #item.weightInit="{item}">
      <EntryWeight
          :item
      />
    </template>
    <template #item.debrisPercent="{item}">
      <v-sheet
          v-if="categoryMap[item.categoryId].isAudit && (item.status=== 'closable' || item.status === 'closed')"
          class="d-flex flex-column text-caption ga-1"
      >
        <div class="d-flex flex-row justify-space-between">
          <div>{{ $t('loss') }} ៖</div>

          <v-sheet
              min-width="30"
              class="text-end font-weight-bold"
          >{{ formatNumber(item.weightLoss, 'standard', 1) }}
          </v-sheet>
        </div>
        <v-divider/>
        <div class="d-flex flex-row justify-space-between">
          <div>{{ $t('debris') }} ៖</div>

          <v-sheet
              min-width="30"
              class="text-end font-weight-bold"
          >{{ formatNumber(item.weightRemainingMaterialAudit, 'standard', 1) }}
          </v-sheet>
        </div>
        <div class="text-right">
          <EntryUtilDebris
              v-if="!([undefined, null].includes(item.lossRemainingAuditPercent))"
              :percent="item.lossRemainingAuditPercent"
          />
          <v-chip
              size="small"
              color="error"
              variant="flat"
              prepend-icon="mdi-alert-circle"
              class="text-caption"
              text="គ្មានកំទេច"
              v-else
          >

          </v-chip>
        </div>
      </v-sheet>
    </template>

    <template #item.totalProgress="{item}">
      <v-hover #="{isHovering, props}">
        <v-sheet
            rounded
            :border="!!isHovering"
            v-bind="props"
            class="cursor-pointer py-2"
            @click="routeByEntryId(item.entryNumber)"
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
      <div>{{ $t('entryDetail') }}: <b>{{ serverSummary.totalInEntry }}</b></div>
      <div class="px-2">|</div>
      <div>{{ $t('outEntry') }}: <b>{{ serverSummary.totalOutEntry }}</b></div>
      <div class="px-2">=></div>
      <div>{{ $t('total') }}: <b>{{ serverSummary.totalCount }}</b></div>
      <!--			<div class="px-2 text-error">(មិនរាប់គ្រឿងជួសជុល)</div>-->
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