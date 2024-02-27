<script setup lang="ts">
import type {Pagination} from "~/types/pagination";

const serverItems = ref<any>([])
const serverPagination: Ref<Pagination | {}> = ref({});
const fetchData = async () => {
  const {records, pagination} = await useJewelry().list({});
  serverItems.value = records;
  serverPagination.value = pagination;
  console.log(serverItems.value);
}
onMounted(() => {
  fetchData()
})
</script>

<template>

</template>

<style scoped>

</style>