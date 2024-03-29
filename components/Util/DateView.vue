<script setup lang="ts">
import {useDateFormat, useTimeAgo} from "@vueuse/core";

interface Props {
  date: string;
  format?: string;
}
const props = defineProps<Props>()
</script>

<template>
  <div class="d-flex flex-column align-start">
    <div>{{useDateFormat(date, format).value}}</div>
    <div class="font-weight-bold text-uppercase">{{useTimeAgo(date).value}}</div>
  </div>
</template>

<style scoped>

</style>