<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
  item: any
}

const props = defineProps<Props>();
const emit = defineEmits(['close'])
</script>

<template>
  <v-card
      width="1100"
  >
    <v-card-title class="text-body-2">
      ដំណើរការទាំងអស់របស់កញ្ចប់ <b>{{ item.entryNumber }}</b>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <EntryCloseTransaction
          :id="item.id"
      />
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          variant="tonal"
          text="close"
          color="error"
          @click="emit('close')"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>