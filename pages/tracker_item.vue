<script setup lang="ts">
const status = ref<string[]>(["Any", "Progress", "Done"]);
const filter = ref({
  status: null,
  receiver: null,
  search: null,
})
</script>

<template>
  <div class="pa-3 d-flex">
    <v-sheet width="200">
      <v-select
          variant="outlined"
          density="comfortable"
          label="Status"
          :items="status"
          hide-details
          v-model="filter.status"
      >

      </v-select>
    </v-sheet>
    <v-sheet width="250" class="px-2">
      <UtilPickedUser
          :label="'ជាង'"
          @selected="args => {
            filter.receiver = args;
          }"
      />
    </v-sheet>
    <v-sheet width="250">
      <v-text-field
          v-model="filter.search"
          variant="outlined"
          density="comfortable"
          label="Search"
          placeholder="Anything"
          hide-details
          clearable=""
      ></v-text-field>
    </v-sheet>
    <v-sheet class="px-2">
      <v-btn
          icon="mdi-magnify"
          @click="()=>{
            console.log('filter =>', filter)
          }"
      ></v-btn>
    </v-sheet>
  </div>
  <v-divider></v-divider>
  <EntryItem
      :filter="filter"
  />
</template>

<style scoped>

</style>