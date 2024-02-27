<script setup lang="ts">
const filter = ref({
  type: null,
  search: null,
  materialCode: null,
  netLevel: null,
})
const types = ['គ្រឿងជួសជុល', 'គ្រឿងផលិត']
</script>

<template>
  <div class="d-flex flex-row">
    <v-sheet width="200">
      <v-select
          variant="outlined"
          label="ប្រភេទគ្រឿង"
          density="comfortable"
          hide-details
          :items="types"
          v-model="filter.type"
      ></v-select>
    </v-sheet>
    <v-sheet width="200" class="ml-2">
      <v-text-field
          variant="outlined"
          label="Search"
          density="comfortable"
          hide-details
          v-model="filter.search"
      ></v-text-field>
    </v-sheet>
  </div>
</template>

<style scoped>

</style>