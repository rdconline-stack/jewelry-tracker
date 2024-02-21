<script setup lang="ts">
interface Props {
  code: string;
  level: number;
}

const props = defineProps<Props>();
const getColor = (code: string) => {
  if (code === 'k' || code === 'K') {
    return 'warning'
  } else if (code === 's' || code === 'S') {
    return 'grey'
  } else {
    return ''
  }
}
</script>

<template>
  <v-chip
      variant="text"
      class="text-uppercase font-weight-bold"
      :text="`${code}-${level}%`"
      :color="getColor(code)"
  ></v-chip>
</template>

<style scoped>

</style>