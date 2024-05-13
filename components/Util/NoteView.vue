<script setup lang="ts">
interface Props {
  note: string | null | undefined;
  height?: number;
  width?: number;
}
const props = defineProps<Props>();
</script>

<template>
  <v-card
      :width="width || 100"
      :height="height || 50"
      border
      variant="text"
  >
    <v-card-text class="pa-1 text-caption text-left font-weight-light">
      {{note}}
    </v-card-text>
  </v-card>
</template>

<style scoped>

</style>