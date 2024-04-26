<script setup lang="ts">
import {useDateFormat, useTimeAgo} from "@vueuse/core";

interface Props {
  date: string;
  format?: string;
  showDay?: boolean;
}
const props = defineProps<Props>()
</script>

<template>
  <div class="d-flex flex-column align-start">
    <div>
      <span v-if="format">{{useDateFormat(date, format).value}}</span>
    </div>
    <div class="font-weight-bold text-uppercase">{{useTimeAgo(date).value}}  <span v-if="showDay">({{$t(useDateFormat(date, 'ddd').value)}})</span></div>
  </div>
</template>

<style scoped>

</style>