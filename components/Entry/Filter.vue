<script setup lang="ts">

const shareFilter = useState<any>('entryFilter', () => {});
const {data: types} = await useFetch('/api/entry-category');
const filter = ref({
  type: null,
  sendTo: null,
  search: null,
});
const loading = ref(false);
const onSearch = () => {
  loading.value = true;
  setInterval(()=> {
    loading.value = false;
  }, 700)
  shareFilter.value = {
    ...shareFilter.value,
    ...filter.value
  };
}
</script>

<template>
  <client-only>
    <div class="d-flex flex-row pa-3 align-center">
      <v-sheet width="220" class="mr-2">
        <v-select
          variant="outlined"
          density="comfortable"
          label="ប្រភេទបញ្ជី"
          v-model="filter.type"
          :items="types"
          item-value="id"
          hide-details
          clearable
          ></v-select>
      </v-sheet>
      <v-sheet width="250" class="mr-2">
        <UtilPickedUser
            :label="'ជាង'"
            @selected="arg => {
            filter.sendTo = arg;
          }"
            @clear="arg => {
            filter.sendTo = null
          }"
        />
      </v-sheet>

      <v-sheet width="200">
        <v-text-field
            variant="outlined"
            density="comfortable"
            hide-details
            label="SEARCH"
            append-inner-icon="mdi-magnify"
            v-model="filter.search"
            @keydown="onSearch"
        ></v-text-field>
      </v-sheet>
      <v-sheet class="pl-1">
        <v-btn
            variant="flat"
            icon="mdi-magnify"
            @click="onSearch"
            :loading="loading"
        ></v-btn>
      </v-sheet>
      <!--    add new entry list-->

    </div>
  </client-only>
</template>

<style scoped>

</style>