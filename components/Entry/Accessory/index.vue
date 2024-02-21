<script setup lang="ts">

interface Props {
  item: any;
}

const props = defineProps<Props>();
const entryCategoryMap = ref(await useEntryCategoryMap());
const emit = defineEmits(['close']);
const tab = ref(null);
</script>

<template>
  <v-card width="850" height="800">
    <v-card-title class="text-body-2 font-weight-bold">
     បន្ថែម/ទទួល គ្រឿងលើបញ្ជី(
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
      <v-tabs
          v-model="tab"
          color="deep-purple-accent-4"
          align-tabs="center"

      >

        <v-tab
            append-icon="mdi-ring"
            class="font-weight-bold"
            :value="1"
        >
          Metal សាច់លោហះ
        </v-tab>
        <v-tab
            append-icon="mdi-diamond"
            class="font-weight-bold"
            :value="2"
        >
          Stone ត្បូង
        </v-tab>
      </v-tabs>
      <v-window v-model="tab">
        <v-window-item
            :value="1"
        >
          <EntryAccessoryAsMaterialNote/>
        </v-window-item>
        <v-window-item
            :value="2"
        >
          <EntryAccessoryAsStoneNote/>
        </v-window-item>
      </v-window>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          variant="tonal"
          text="close"
          color="error"
          @click="emit('close')"
      ></v-btn>
      <v-spacer></v-spacer>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>
