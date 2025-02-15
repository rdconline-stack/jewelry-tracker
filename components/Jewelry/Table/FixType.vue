<script
    setup
    lang="ts"
>
import type {Header} from "~/types/type";


const itemPerPage = ref(25);

const componentRef = ref()
const headers: Header[] = [
  {
    title: $t('index'),
    key: 'index',
    width: 20,
    sortable: false,
    align: 'start'
  },
  {
    title: $t('type'),
    key: 'type',
    value: 'isManufacturing',
    sortable: true,
    align: 'start'
  },
  {
    title: $t('material'),
    key: 'material',
    sortable: false,
    align: 'center',
  },
  {
    title: $t('jewelryInfo'),
    key: 'jewelryInfo',
    sortable: true,
    align: 'start'
  },
  {
    title: $t('customer'),
    key: 'customer',
    value: 'customerId',
    sortable: false,
    align: 'center',
  },
  {
    title: $t('createdAt'),
    key: 'createdAt',
    sortable: false,
    align: 'start',
  },
  {
    title: $t('createdBy'),
    key: 'createdByProfile',
    sortable: false,
    align: 'center',
  },
  {
    title: $t('weightUpdate'),
    key: 'updatedWeight',
    sortable: false,
    align: 'end'
  },
  {
    title: $t('updatedAt'),
    key: 'updatedAt',
    sortable: false,
    align: 'center',
  },
  {
    title: $t('updatedBy'),
    key: 'updatedByProfile',
    sortable: false,
    align: 'center',
  },

  {
    title: $t('action'),
    key: 'action',
    sortable: false,
    align: 'end'
  }
];
const filterI = inject('jwFilter');
const currentPage = ref(1)
const refresh = () => {
  currentPage.value = 1;
  componentRef.value.onFilter()
}
defineExpose({
  refresh
})
const updateOption = (event: any) => {
  // useUtil().testJson(event)
}

onMounted(() => {
  useCustomer().groupList();
  useCustomer().list();
})

</script>

<template>
  <UtilTableServer
      ref="componentRef"
      :item-per-page="itemPerPage"
      :filter="filterI"
      url="/api/jewelry_list"
      #default="{loading, items, pagination, handlerPagination}"
  >
    <v-divider/>
    <v-data-table-server
        v-model:page="currentPage"
        v-model:items-per-page="itemPerPage"
        :headers
        :items="items"
        :loading
        :height="$vuetify.display.height - 184"
        :itemsLength="pagination?.totalRecord || 0"
        :itemsPerPageText="$t('itemsPerPageText')"
        @update:itemsPerPage="handlerPagination({limit: $event})"
        @update:page="handlerPagination({page: $event})"
        @update:sortBy="handlerPagination({sortBy: $event})"
        @update:options="updateOption"
        hover
        fixed-header
        fixed-footer
    >
      <template #loading>
        <v-skeleton-loader
            type="list-item-two-line@2"
        ></v-skeleton-loader>
      </template>
      <template #no-data>
        <UtilEmpty
            :title="$t('noData')"
        />
      </template>
      <template #item.index="{value}">
        {{ value }}.
      </template>
      <template #item.material="{item}">
        <UtilMaterialView
            :level="item.netLevel"
            :code="item.materialCode"
        />
      </template>
      <template #item.type="{item, value}">
        <v-sheet
            width="110"
            class="d-flex flex-column align-start ga-1"
        >
          <v-chip
              variant="tonal"
              color="success"
              append-icon="mdi-hexagram"
              label
              size="small"
              v-if="!value"
              :text="$t('fix')"
          ></v-chip>
          <v-chip
              variant="flat"
              color="primary"
              append-icon="mdi-folder-alert"
              label
              size="small"
              v-if="value"
          >
            {{ $t('manufacturing') }}
          </v-chip>
          <div class="d-flex flex-row align-center">
            <v-icon
                size="small"
                icon="mdi-clipboard-list"
            />
            <v-badge
                floating
                color="success"
                content="លក់ចេញ"
                :model-value="item.stockStatus == 'SOLD'"
            >
              <div class="text-indigo font-weight-bold">:{{ item.orderNumber || 'គ្មានលេខបញ្ជី' }}</div>
            </v-badge>
          </div>
          <div class="d-flex flex-row">
            {{ $t(item.manufacturingStage || item.productionStep.toLowerCase()) }}
            <!--										<LogicStageStatus-->
            <!--											:status="item.manufacturingStageStatus"-->
            <!--											#="{color, icon}"-->
            <!--										>-->
            <!--											<v-icon-->
            <!--												:icon="icon"-->
            <!--												:color="color"-->
            <!--											></v-icon>-->
            <!--										</LogicStageStatus>-->
            <!--						<v-chip v-if="item.stockStatus == 'SOLD'">{{ $t('sold') }}</v-chip>-->
          </div>
        </v-sheet>
      </template>


      <template #item.jewelryInfo="{item}">
        <v-badge
            rounded
            color="error"
            v-model="item.isLocked"
            offset-y="12"
            offset-x="20"
        >
          <template #badge>
            <div>{{ $t('locked') }}
              <v-icon>mdi-lock</v-icon>
            </div>
          </template>
          <UtilJewelryInformation
              class="mt-2"
              :item="item"
              :width="320"
              :show-material="false"
              :dialog-image="true"
          />
        </v-badge>
      </template>
      <template #item.customer="{value}">
        <div class="d-flex align-center justify-center">
          <LogicCustomer
              :id="value"
              #="{customerName, color, group, phone}"
          >
            <v-card
                variant="tonal"
                min-width="200"
                class="pa-2 flex-column "
            >
              <div class="d-flex flex-row justify-space-between"><strong :class="`text-${color}`">{{
                  group
                }}:</strong>
                <div class="text-right flex-fill">{{ customerName }}</div>
              </div>
              <div class="text-right font-weight-bold">{{ phone }}</div>
            </v-card>
          </LogicCustomer>
        </div>
      </template>
      <template #item.createdByProfile="{value}">
        <v-sheet
            min-width="120"
            class="pa-2 rounded d-flex flex-row align-center justify-space-between"
            border
            v-if="value"
        >
          <div>{{ value.fullName }}</div>
          <div>
            <v-avatar size="35">
              <UtilImage
                  :aspect-ratio="1"
                  :src="value.avatarUrl"
              />
            </v-avatar>
          </div>
        </v-sheet>
      </template>
      <template #item.createdAt="{value}">
        <div class="d-flex justify-center">
          <UtilDateView
              v-if="value"
              class="text-body-2"
              :date="value"
              format="DD/MM/YYYY hh:mm A"
              :show-day="true"
          />
        </div>
      </template>
      <template #item.updatedByProfile="{value}">
        <v-sheet
            min-width="120"
            class="pa-2 rounded d-flex flex-row align-center justify-space-between"
            border
            v-if="value"
        >
          <div>{{ value.fullName }}</div>
          <div>
            <v-avatar size="35">
              <UtilImage
                  :aspect-ratio="1"
                  :src="value.avatarUrl"
              />
            </v-avatar>
          </div>
        </v-sheet>
      </template>
      <template #item.updatedAt="{value}">
        <div class="d-flex justify-center">
          <UtilDateView
              class="text-body-2"
              :date="value"
              format="DD/MM/YYYY hh:mm A"
              :show-day="true"
          />
        </div>
      </template>

      <template #item.updatedWeight="{value, item}">
        <strong class="text-indigo">ដើម៖ {{ item.initWeight || '?' }}</strong><br>
        <strong class="text-indigo">បច្ចុប្បន្ន៖ {{ value }}</strong><br>
        <strong class="text-indigo">សំបក៖ {{ item.netWeight }}</strong>
      </template>
      <template #item.notes="{value}">
        <div
            class="d-flex justify-end"
            v-if="value"
        >
          <UtilNoteView
              :width="145"
              :note="value[0]"
          />
        </div>
      </template>
      <template #item.action="{item}">
        <slot
            :item="item"
            name="action"
        ></slot>
      </template>
    </v-data-table-server>
  </UtilTableServer>
</template>

<style scoped>

</style>