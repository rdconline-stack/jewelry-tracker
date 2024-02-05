<script setup lang="ts">
const props = defineProps(['selectedItem']);
const entryCategoryMap = ref(await useEntryCategoryMap());
const emit = defineEmits(['close']);
const tab = ref(null);
const {data: entryMaterialNotes} = await useFetch('/api/entry-material-not');
</script>

<template>
  <v-card width="500">
    <v-card-title class="text-body-2 font-weight-bold">
      បន្ថែមគ្រឿងក្នុងបញ្ជី(
      {{selectedItem.id}}
      <v-chip
          size="small"
          class="font-weight-bold"
          :append-icon="entryCategoryMap[selectedItem.type].icon"
          :text="entryCategoryMap[selectedItem.type].title"
          :color="entryCategoryMap[selectedItem.type].color"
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
            :value="1"
        >
          Metal សាច់លោហះ
        </v-tab>
        <v-tab
            append-icon="mdi-diamond"
            :value="2"
        >
          Stone ត្បូង
        </v-tab>
      </v-tabs>
      <v-window v-model="tab">
        <v-window-item
            transition="false"
            :value="1"
        >
            <EntryAccessoryAsMaterialNote />
        </v-window-item>
        <v-window-item
            :value="2"
        >
          <v-sheet height="450" border>


          </v-sheet>
        </v-window-item>
      </v-window>
    </v-card-text>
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
