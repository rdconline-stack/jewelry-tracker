<script
    setup
    lang="ts"
>
import {UtilCategoryJewelry, UtilSelectCustomer} from "#components";

const emit = defineEmits<{
  (e: 'filter'): void
}>();

const filter = inject<any>('jwFilter');
const types = useJewelry().types;
const dialog = ref(false);
const displayCategory = ref<string>();
const displayCustomer = ref<string>();
const componentType = shallowRef();
const propsAndEvents = shallowRef<any>({
  props: {},
  events: {}
});
const isExpand = ref(false);
const isSold = ref(false);
const searchType = ref<'order' | 'jewelry'>('jewelry')
const searchValue = ref(null)
const openCategory = () => {
  componentType.value = UtilCategoryJewelry;
  propsAndEvents.value = {
    prop: {},
    events: {
      close: eventPickCategory
    }
  }
  dialog.value = true;
}
const eventPickCategory = (event: any) => {
  if (event) {
    displayCategory.value = event.title
    filter.value.categoryId = event.id;
  }
  dialog.value = false
}
const openCustomer = () => {
  componentType.value = UtilSelectCustomer;
  propsAndEvents.value = {
    props: {
      icon: 'mdi-account-search-outline',
      title: $t('pick') + $t('customer'),
      group: filter.value.customerGroup
    },
    events: {
      close: eventPickCustomer
    }
  }
  dialog.value = true;
}
const eventPickCustomer = (event: any) => {
  console.log(event)
  if (event) {
    displayCustomer.value = `${event.group}-${event.name || ''}`;
    filter.value.customerGroup = event.group;
    filter.value.customerId = event.id;
  }
  dialog.value = false
};

const clearCustomer = () => {
  displayCustomer.value = '';
  filter.value.customerGroup = null;
  filter.value.customerId = null;
}
const clearCategory = () => {
  displayCategory.value = '';
  filter.value.categoryId = null;
}

const onFilter = () => {
  filter.value.stock_status = null
  if (searchType.value === 'order') {
    filter.value.orderNumber = searchValue.value;
    filter.value.search = null
  }
  if (searchType.value === 'jewelry') {
    filter.value.search = searchValue.value;
    filter.value.orderNumber = null
  }
  if (isSold.value) {
    filter.value.stock_status = 'SOLD'
  }
  emit('filter');
}
</script>

<template>
  <v-sheet class="d-flex flex-row overflow-x-auto ga-2">
    <template v-if="!isExpand">
      <v-checkbox
          density="compact"
          hide-details
          color="primary"
          :label="$t('myEntry')"
          v-model="filter.onlyMe"
      ></v-checkbox>
      <v-checkbox
          density="compact"
          hide-details
          color="primary"
          :label="$t('sold')"
          v-model="isSold"
      ></v-checkbox>
    </template>
    <v-btn
        variant="text"
        :icon="isExpand ? 'mdi-chevron-left':'mdi-chevron-right'"
        @click="isExpand = !isExpand"
    ></v-btn>
    <template v-if="isExpand">
      <v-sheet width="200">
        <v-select
            :label="$t('resource')"
            variant="outlined"
            density="comfortable"
            hide-details
            prepend-inner-icon="mdi-source-merge"
            clearable
            :items="types"
            v-model="filter.isManufacturing"
        ></v-select>
      </v-sheet>
      <v-sheet width="215">
        <LogicStages #="{stages}">
          <v-select
              :label="$t('stage')"
              variant="outlined"
              density="comfortable"
              hide-details
              prepend-inner-icon="mdi-tools"
              clearable
              :items="stages"
              v-model="filter.stage"
          >
            <template #item="{item, props}">
              <v-list-item v-bind="props">
                <v-list-item-subtitle>{{ $t(item.value) }}</v-list-item-subtitle>
              </v-list-item>
            </template>
            <template #selection="{item}">
              {{ $t(item.value) }}
            </template>
          </v-select>
        </LogicStages>
      </v-sheet>
      <v-sheet width="230">
        <v-text-field
            :label="$t('type')"
            variant="outlined"
            density="comfortable"
            hide-details
            clearable
            prepend-inner-icon="mdi-shape-plus"
            v-model="displayCategory"
            class="text-caption"
            @click:clear="clearCategory"
        >
          <template #append-inner>
            <v-btn
                size="small"
                variant="tonal"
                icon="mdi-arrow-right-circle"
                @click="openCategory"
            ></v-btn>
          </template>
        </v-text-field>
      </v-sheet>
      <v-sheet width="200">
        <UtilMaterialAndNetLevel
            :label="$t('materialAndNetPick')"
            :show-weight="false"
            v-model:material-code="filter.materialCode"
            v-model:net-level="filter.netLevel"
        />
      </v-sheet>
    </template>
    <v-sheet width="280">
      <v-text-field
          :placeholder="$t('customer')"
          variant="outlined"
          density="comfortable"
          readonly
          hide-details
          clearable
          v-model="displayCustomer"
          @click:clear="clearCustomer"
          @click="openCustomer"
      >

      </v-text-field>
    </v-sheet>

    <v-sheet width="250">
      <LogicUser #="{users}">
        <v-select
            :placeholder="$t('orderUser')"
            variant="outlined"
            density="comfortable"
            hide-details
            prepend-inner-icon="mdi-account"
            clearable
            :items="(users || [])"
            item-value="id"
            v-model="filter.createdBy"
        >
          <template #item="{item, props}">
            <v-list-item
                v-bind="props"
                :title="$t(item.raw.fullName) "
            >
              <template v-slot:prepend>
                <v-avatar

                    color="primary"
                >
                  <UtilImage
                      :src="item.raw.avatarUrl"
                      size="44"
                      v-if="item.raw.avatarUrl"
                  />
                  <span v-else>{{
                      ($t(item.raw.fullName)).trim()[0]
                    }}</span>
                </v-avatar>
              </template>
            </v-list-item>
          </template>
          <template #selection="{item}">
            {{ ($t(item.raw.fullName) || '') }}
          </template>
        </v-select>
      </LogicUser>
    </v-sheet>
    <v-sheet width="250">
      <UtilMultiSearch
          v-model:type="searchType"
          v-model:value="searchValue"
          @keydown:enter="onFilter"
      />
    </v-sheet>
    <!--		<v-sheet width="230">-->
    <!--			<v-text-field-->
    <!--				variant="outlined"-->
    <!--				:label="$t('search')"-->
    <!--				density="comfortable"-->
    <!--				clearable-->
    <!--				hide-details-->
    <!--				v-model="filter.search"-->
    <!--				@update:model-value="throttleFilter"-->
    <!--			></v-text-field >-->
    <!--		</v-sheet >-->
    <v-btn
        :loading
        :disabled="loading"
        variant="elevated"
        icon="mdi-magnify"
        @click="onFilter"
    ></v-btn>
  </v-sheet>
  <v-dialog
      v-model="dialog"
      width="auto"
  >
    <component
        :is="componentType"
        v-bind="propsAndEvents.props"
        v-on="propsAndEvents.events"
    />

  </v-dialog>
</template>

<style scoped>

</style>