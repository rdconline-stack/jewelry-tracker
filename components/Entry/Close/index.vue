<script setup lang="ts">
interface Props {
  item: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const entryCategoryMap = await useEntryCategoryMap();
const loading = ref(false);
const onSubmit = () => {
  loading.value = true;
  setInterval(() => {
    loading.value = false;
    emit('close');
  }, 700);
}
</script>

<template>
  <v-card>
    <v-toolbar
        density="compact"
    >
      <v-btn
          icon="mdi-close"
          dark
          @click="emit('close')"
      >
      </v-btn>
      <v-toolbar-title class="text-body-2 font-weight-bold">
        បិទបញ្ជី ({{ item.entryNumber }}
        <v-chip
            size="small"
            class="font-weight-bold"
            :append-icon="entryCategoryMap[item.categoryId].icon"
            :text="entryCategoryMap[item.categoryId].title"
            :color="entryCategoryMap[item.categoryId].color"
        ></v-chip>
        )
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn
          variant="elevated"
          append-icon="mdi-arrow-up-box"
          text="បិតបញ្ជី"
          color="indigo"
          :disabled="!item.isClosable"
          :loading="loading"
          @click="onSubmit"
      ></v-btn>
    </v-toolbar>
    <v-divider></v-divider>
    <v-card-text class="pa-2">
      <v-row dense>
        <v-col cols="5">
          <v-sheet
              :height="$vuetify.display.height - 65"
              border
          >
            <EntryCloseDetail
                :id="props.item.id"
            />
          </v-sheet>
        </v-col>
        <v-col>
          <v-row dense>
            <v-col>
              <v-sheet border height="600">
                <EntryCloseMaterial
                    :id="props.item.id"
                />
              </v-sheet>
            </v-col>
            <v-col>
              <v-sheet border height="600">
                <EntryCloseStone
                    :id="props.item.id"
                />
              </v-sheet>
            </v-col>
            <v-col>
              <v-sheet border height="600">
                <EntryCloseSpare
                    :id="props.item.id"
                />
              </v-sheet>
            </v-col>
          </v-row>

          <v-sheet class="mt-2" :height="$vuetify.display.height - 673" border>
            <EntryCloseSummary
                :item="item"
            />
          </v-sheet>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<style scoped>

</style>