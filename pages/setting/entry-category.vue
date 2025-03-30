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
  if (status.value == 'success' && data.value) {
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
  {title: `📸 ${$t('photoRequired')}`, key: 'isPhotoRequired'},
  {title: `⚖️ ${$t('isAudit')}`, key: 'isAudit'},
  {title: `🪜 ${$t('sortOrder')}`, key: 'sortOrder'},
  {title: `${$t('strictReturnWeight')}`, key: 'strictReturnWeight'},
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
    sortOrder: editingData.value.sortOrder,
    telegramChatId: editingData.value.telegramChatId,
    telegramMessageThreadId: editingData.value.telegramMessageThreadId,
    color: editingData.value.color,
    icon: editingData.value.icon,
    strictReturnWeight: editingData.value.strictReturnWeight,
    isPrint: editingData.value.isPrint
  });
  loading.value = false;
  if (res) {
    await refresh()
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
      <template #item.strictTolerant="{value}">
        <span v-if="value">+/- <b>{{ value }}%</b></span>
      </template>
      <template #item.strictReturnWeight="{value}">
        <span v-if="value"><b>{{ value }}</b></span>
      </template>
      <template #item.isPhotoRequired="{value}">
        <SettingCheck :value/>
      </template>
      <template #item.isPrint="{value}">
        <SettingCheck :value/>
      </template>
      <template #item.isAudit="{item}">
        <v-icon :color="item.isAudit ? 'success' : 'error'">
          {{ item.isAudit ? '$success' : '$error' }}
        </v-icon>
      </template>
      <template #item.action="{item}">
        <v-btn
            icon="$edit"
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
        width="auto"
        persistent
    >
      <UtilDialogCard
          @close="editDialog = false"
          :title="editingData.id ?  $t('entryCategory') : $t('createEntryCategory')"
          :icon="editingData.id ?  'pencil' : 'plus'"
      >
        <v-form class="pa-2">
          <v-text-field
              :label="$t('title')"
              v-model="editingData.title"
              :rules="[
							(value: any) => !!value || $t('needToFill')
						]"
          >
            <template #append>
              <v-select
                  width="100"
                  :items="icons"
                  label="Icon"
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
          <h4 class="pb-2 pl-2">ពណ័សម្គាល់</h4>
          <v-slide-group
              mandatory
              v-model="toggleColor"
              @update:model-value="(args:any) => {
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

          <h4 class="pa-2">កំណត់លើការប្រើប្រាស់</h4>
          <v-sheet
              class="pa-2 pt-0 border d-flex flex-column ga-3"
              rounded
          >
            <div class="d-flex flex-row justify-space-evenly">
              <v-checkbox
                  :label="$t('materialStrict')"
                  v-model="editingData.isMaterialStrict"
                  hide-details
              ></v-checkbox>
              <v-checkbox
                  :label="$t('isAudit')"
                  v-model="editingData.isAudit"
                  hide-details
              ></v-checkbox>
              <v-checkbox
                  :label="$t('photoRequired')"
                  v-model="editingData.isPhotoRequired"
                  hide-details
              ></v-checkbox>
              <v-checkbox
                  :label="$t('print')"
                  v-model="editingData.isPrint"
                  hide-details
              ></v-checkbox>
            </div>
            <div class="d-flex flex-column ga-4 pb-2 text-body-2">
              <v-sheet class="d-flex flex-row justify-space-between align-center">
                <pre>{{ $t('sortOrder') }}</pre>
                <div>
                  <v-text-field
                      width="150"
                      :label="$t('sortOrder')"
                      type="number"
                      hide-details
                      v-model="editingData.sortOrder"
                  ></v-text-field>
                </div>
              </v-sheet>
              <v-sheet class="d-flex flex-row justify-space-between align-center">
                <pre>{{ $t('strictTolerant') }}</pre>
                <div>
                  <v-text-field
                      width="150"
                      type="number"
                      hide-details
                      v-model="editingData.strictTolerant"
                  ></v-text-field>
                </div>
              </v-sheet>
              <v-sheet class="d-flex flex-row justify-space-between align-center">
                <pre>{{ $t('stage') }}</pre>
                <div>
                  <v-select
                      width="150"
                      :items="stages"
                      type="number"
                      hide-details
                      v-model="editingData.stage"
                  ></v-select>
                </div>
              </v-sheet>
              <v-sheet class="d-flex flex-row justify-space-between align-center">
                <pre>{{ $t('strictReturnWeight') }}</pre>
                <div>
                  <v-text-field
                      width="150"
                      type="number"
                      hide-details
                      v-model="editingData.strictReturnWeight"
                  ></v-text-field>
                </div>
              </v-sheet>

            </div>
          </v-sheet>
          <h4 class="pa-2">Telegram Configuration:</h4>
          <div class="d-flex justify-space-between ga-2">
            <v-text-field
                width="200"
                label="Telegram Chat Id"
                type="number"
                hide-details
                v-model="editingData.telegramChatId"
            ></v-text-field>
            <v-text-field
                label="Thread Id"
                type="number"
                hide-details
                v-model="editingData.telegramMessageThreadId"
            ></v-text-field>
          </div>

        </v-form>
        <template #submit>
          <v-btn
              variant="flat"
              prepend-icon="mdi-floppy"
              @click="onSave"
              :loading="loading"
          >
            {{ $t('save') }}
          </v-btn>
        </template>
      </UtilDialogCard>
    </v-dialog>
  </v-sheet>
</template>
