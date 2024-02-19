<script setup lang="ts">
interface Props {
  item: any;
}
const props = defineProps<Props>()
</script>

<template>
  <v-card width="700">
    {{item.entryNumber}}
  </v-card>
</template>

<style scoped>

</style>