<script setup lang="ts">

const shareFilter = useState<any>('entryFilter', () => {

})
const filter = ref({
  search: null,
})
const onSearch = () => {
  shareFilter.value = {
    ...shareFilter.value,
    ...filter.value
  };
}
</script>

<template>
  <div class="d-flex flex-row pa-3 align-center">

    <v-sheet width="200">
      <v-text-field
          variant="outlined"
          density="comfortable"
          hide-details
          label="SEARCH"
          append-inner-icon="mdi-magnify"
          v-model="filter.search"
      ></v-text-field>
    </v-sheet>
    <v-sheet class="pl-1">
      <v-btn
          variant="flat"
          icon="mdi-magnify"
          @click="onSearch"
      ></v-btn>
    </v-sheet>
    <!--    add new entry list-->
    <slot>

    </slot>

  </div>
</template>

<style scoped>

</style>