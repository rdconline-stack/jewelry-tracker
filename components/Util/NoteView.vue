<script setup lang="ts">
const props = defineProps(['width', 'height', 'note'])
</script>

<template>
  <v-card
      :width="width || 100"
      :height="height || 50"
      border
      variant="text"
  >
    <v-card-text class="pa-1 text-caption font-weight-light">
      {{note}}
    </v-card-text>
  </v-card>
</template>

<style scoped>

</style>