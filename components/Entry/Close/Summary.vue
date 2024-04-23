<script setup lang="ts">
interface Props {
  entryId: any;
}
const props = defineProps<Props>();
</script>

<template>
  <div class="font-weight-bold pa-7">{{entryId}}</div>
</template>

<style scoped>

</style>