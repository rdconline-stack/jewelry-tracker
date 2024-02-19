<script setup lang="ts">
interface Props {
  item: any;
}

const props = defineProps<Props>();
const entryCategoryMap = await useEntryCategoryMap();
const items = ref<any>([])
const onFetchData = async () => {
  const {data: jw} = await useFetch('/api/jewelry', {
    method: 'GET',
    params: {
      idEntryDetail: props.item.detail
    }
  });
  items.value = jw.value
};
const emit = defineEmits(['close'])
onMounted(() => {
  onFetchData();
})
</script>

<template>
  <v-card width="600">
    <v-card-title
        class="text-body-2 font-weight-bold"
    >
      ដកគ្រឿងចេញពី (
      {{ item.entryNumber }}
      <v-chip
          size="small"
          class="font-weight-bold"
          :append-icon="entryCategoryMap[item.categoryId].icon"
          :text="entryCategoryMap[item.categoryId].title"
          :color="entryCategoryMap[item.categoryId].color"
      ></v-chip>
      )
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <v-list class="pa-0 overflow-y-auto" height="500">
        <template v-for="(item, i) in items">
          <v-list-item>
            <v-row dense align="center">
              <v-col cols="1">
                {{ i + 1 }}.
              </v-col>
              <v-col cols="5">
                <div class="font-weight-bold text-subtitle-2">{{ item.code }}</div>
                <div class="text-body-2">កម្រិត &ទំហំ៖{{ item.grade }}-{{ item.size }}</div>
                <div class="text-body-2">ទម្ងន់ដើម៖ {{ item.weightInit }}</div>
              </v-col>
              <v-col align="center">
                <UtilImage
                    :width="120"
                    :src="item.avatarUrl"
                    :dialog="true"
                />
              </v-col>
              <v-col align="end">
                <v-dialog
                    width="auto"
                >
                  <template v-slot:activator="{props}">
                    <v-btn
                        variant="elevated"
                        text="ដកចេញ"
                        color="indigo"
                        append-icon="mdi-restore"
                        v-bind="props"
                    ></v-btn>
                  </template>
                  <template v-slot:default="{isActive}">
                    <UtilAskToDelete
                        :text="'តើពិតជាដកគ្រឿងនេះចេញ ' + item.code + '?'"
                        @confirm="isActive.value = false"
                        @disprove="arg => {
                          isActive.value = false;
                        }"
                    />
                  </template>
                </v-dialog>
              </v-col>
            </v-row>
          </v-list-item>
          <v-divider></v-divider>
        </template>
      </v-list>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          variant="text"
          text="close"
          @click="emit('close')"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>