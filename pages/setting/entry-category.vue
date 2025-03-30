<script
    setup
    lang="ts"
>
const {
  data,
  status,
  refresh
} = useAsyncData('entryCategories', async () => await useEntryCategory().list(true));

const categories = computed(() => {
  let lists: any = [];
  if (status.value == 'success') {
    lists = data.value.value
  }
  return lists;
})

const editDialog = ref(false);
const editingData = ref();
const columns = [
  {title: $t('entryCategory'), key: 'title'},
  {title: `🧲 ${$t('materialStrict')}`, key: 'isMaterialStrict'},
  {title: `📐 ${$t('strictTolerant')}`, key: 'strictTolerant'},
  {title: `📐 ${$t('strictReturnWeight')}`, key: 'strictReturnWeight'},
  {title: `📸 ${$t('photoRequired')}`, key: 'isPhotoRequired'},
  {title: `⚖️ ${$t('isAudit')}`, key: 'isAudit'},
  {title: `🪜 ${$t('sortOrder')}`, key: 'sortOrder'},
  {title: `🖨️ ${$t('print')}`, key: 'isPrint'},
  {title: `💬 ${$t('telegram')}`, key: 'telegramChatId'},
  {title: `💬 ${$t('message_thread')}`, key: 'telegramMessageThreadId'},
  {title: `${$t('edit')}`, key: 'action'},
];
const stages = ['CASTING', 'ASSEMBLY', 'SETTING', 'FINISHING'];
const getRowProps = (item: any) => {
  const c = `bg-${item.color}-lighten-5`;
  return {
    class: {
      c
    }
  };
}
const onUpsert = (item: any) => {
  editingData.value = {...item};
  editDialog.value = true;
}
const colors = ['yellow', 'orange', 'red', 'purple', 'blue', 'green', 'brown'];
const icons = ['mdi-robot-industrial', 'mdi-shaker', 'mdi-flare', 'mdi-spray-bottle', 'mdi-diamond-stone', 'mdi-hammer-screwdriver', 'mdi-pencil'];
const toggleColor = ref();
const loading = ref(false);
const onSave = async () => {
  loading.value = true;
  const res = await useEntryCategory().upsert({
    id: editingData.value.id,
    title: editingData.value.title,
    isPhotoRequired: editingData.value.isPhotoRequired,
    isMaterialStrict: editingData.value.isMaterialStrict,
    strictTolerant: editingData.value.strictTolerant,
    strictReturnWeight: editingData.value.strictReturnWeight,
    sortOrder: editingData.value.sortOrder,
    telegramChatId: editingData.value.telegramChatId,
    telegramMessageThreadId: editingData.value.telegramMessageThreadId,
    color: editingData.value.color,
    icon: editingData.value.icon
  });
  loading.value = false;
  if (res) {
    refresh()
    editDialog.value = false;
  }
}
watch(editingData, value => {
  if (value.color) {
    toggleColor.value = colors.findIndex(c => c == value.color);
  }
})
</script>
<template>
  <v-sheet>
    <v-data-table-virtual
        hover
        :items="categories"
        :headers="columns"
        :row-props="getRowProps"
        :loading="status == 'pending'"
    >
      <template #loading>
        <UtilLoading/>
      </template>
      <template #item.title="{item}">
        <v-icon
            :color="item.color"
            :icon="item.icon"
            size="18"
            start
        ></v-icon>

        <span>{{ item.title }}</span>
      </template>
      <template #item.isMaterialStrict="{item}">
        <v-icon :color="item.isMaterialStrict ? 'success' : 'error'">
          {{ item.isMaterialStrict ? '$success' : '$error' }}
        </v-icon>
      </template>
      <template #item.strictTolerant="{item}">
        +/-{{ item.strictTolerant }}%
      </template>
      <template #item.isPhotoRequired="{item}">
        <v-icon :color="item.isPhotoRequired ? 'success' : 'error'">
          {{ item.isPhotoRequired ? '$success' : '$error' }}
        </v-icon>
      </template>
      <template #item.isAudit="{item}">
        <v-icon :color="item.isAudit ? 'success' : 'error'">
          {{ item.isAudit ? '$success' : '$error' }}
        </v-icon>
      </template>
      <template #item.action="{item}">
        <v-btn
            :prepend-icon="'$edit'"
            variant="text"
            @click="() => onUpsert(item)"
        ></v-btn>
      </template>
    </v-data-table-virtual>
    <v-fab
        class="me-4"
        icon="mdi-plus"
        location="top end"
        absolute
        offset
        @click="() => onUpsert({})"
    ></v-fab>
    <v-dialog
        v-model="editDialog"
        width="500"
    >
      <v-card>
        <v-card-title>{{ $t('entryCategory') }}</v-card-title>
        <v-form class="px-5">
          <v-text-field
              :label="$t('title')"
              v-model="editingData.title"
          >
            <template #append>
              <v-select
                  :items="icons"
                  label="icon"
                  hide-details
                  v-model="editingData.icon"
              >
                <template #item="{item, props}">
                  <v-list-item
                      v-bind="props"
                      :value="item.value"
                  >
                    <template #title>
                      <v-icon>{{ item.title }}</v-icon>
                    </template>
                  </v-list-item>
                </template>
                <template #selection="{item}">
                  <v-icon>{{ item.title }}</v-icon>
                </template>
              </v-select>
            </template>
          </v-text-field>

          <div class="d-flex justify-space-between">
            <v-checkbox
                :label="$t('materialStrict')"
                v-model="editingData.isMaterialStrict"
            ></v-checkbox>
            <v-checkbox
                :label="$t('isAudit')"
                v-model="editingData.isAudit"
            ></v-checkbox>
          </div>
          <div class="d-flex justify-space-between">
            <v-checkbox
                :label="$t('photoRequired')"
                v-model="editingData.isPhotoRequired"
            ></v-checkbox>
            <v-checkbox
                :label="$t('print')"
                v-model="editingData.isPrint"
            ></v-checkbox>
          </div>
          <div class="d-flex justify-space-between">
            <v-sheet width="200">
              <v-text-field
                  :label="$t('strictTolerant')"
                  type="number"
                  v-model="editingData.strictTolerant"
              ></v-text-field>
            </v-sheet>
            <v-sheet width="200">
              <v-text-field
                  :label="$t('strictReturnWeight')"
                  type="number"
                  v-model="editingData.strictReturnWeight"
              ></v-text-field>
            </v-sheet>
          </div>
          <div class="d-flex justify-space-between">
            <v-sheet width="190">
              <v-select
                  :items="stages"
                  :label="$t('stage')"
                  type="number"
                  v-model="editingData.stage"
              ></v-select>
            </v-sheet>
            <v-sheet width="100">
              <v-text-field
                  :label="$t('sortOrder')"
                  type="number"
                  v-model="editingData.sortOrder"
              ></v-text-field>
            </v-sheet>
          </div>
          <div class="d-flex justify-space-between">
            <v-sheet width="200">
              <v-text-field
                  label="telegram chat id"
                  type="number"
                  v-model="editingData.telegramChatId"
              ></v-text-field>
            </v-sheet>
            <v-sheet width="200">
              <v-text-field
                  label="thread id"
                  type="number"
                  v-model="editingData.telegramMessageThreadId"
              ></v-text-field>
            </v-sheet>
          </div>
          <v-slide-group
              mandatory
              v-model="toggleColor"
              @update:model-value="args => {
                        if(args > 0) {
                            editingData.color = (colors || [])[args - 1];
                        }else{
                            editingData.color = null;
                        }
                    }"
          >
            <v-slide-group-item
                v-slot="{ isSelected, toggle }"
            >
              <v-badge
                  :model-value="isSelected"
                  color="primary"
                  offset-x="10"
                  offset-y="10"
              >
                <template #badge>
                  <v-icon>mdi-check</v-icon>
                </template>
                <v-btn
                    class="ma-2"
                    rounded
                    @click="toggle"
                    color="white"
                    icon=""
                    size="x-small"
                >
                </v-btn>
              </v-badge>
            </v-slide-group-item>
            <v-slide-group-item
                v-for="color in colors"
                :key="`ec${color}`"
                v-slot="{ isSelected, toggle }"
            >
              <v-badge
                  :model-value="isSelected"
                  color="primary"
                  offset-x="10"
                  offset-y="10"
              >
                <template #badge>
                  <v-icon>mdi-check</v-icon>
                </template>
                <v-btn
                    class="ma-2"
                    rounded
                    @click="toggle"
                    :value="color"
                    :color="color"
                    icon=""
                    size="x-small"
                >
                </v-btn>
              </v-badge>
            </v-slide-group-item>
          </v-slide-group>
        </v-form>
        <v-card-actions>
          <v-btn
              color="secondary"
              @click="editDialog = false"
          >{{ $t('cancel') }}
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn
              variant="flat"
              prepend-icon="mdi-floppy"
              @click="onSave"
              :loading="loading"
          >
            {{ $t('save') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-sheet>
</template>
