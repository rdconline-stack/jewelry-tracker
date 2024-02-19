<script setup lang="ts">
interface Props {
  item: any;
}

const props = defineProps<Props>();
const entryCategoryMap = await useEntryCategoryMap();
</script>

<template>
  <v-card width="600">
    <v-card-title
        class="text-body-2 font-weight-bold"
    >
      បិទបញ្ជី (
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
  </v-card>
</template>

<style scoped>

</style>