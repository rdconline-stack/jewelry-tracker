<script setup lang="ts">
const {data: items} = await useFetch('/api/entry-material-not');
</script>

<template>
  <v-list height="450" class="pa-0 overflow-y-auto">
    <template v-for="(item, i) in items">
      <v-list-item></v-list-item>
      <v-divider></v-divider>
    </template>
  </v-list>

</template>

<style scoped>

</style>