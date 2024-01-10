<script setup lang="ts">
const headers = ref([
  {align: 'start', key: 'index', sortable: false},
  {align: 'end', key: 'code', sortable: false},
  {align: 'center', key: 'photo', sortable: false},
  {align: 'end', key: 'weight', sortable: false},
])
const picked: Ref<any[]> = ref([]);
</script>

<template>
  <v-data-table-virtual
      no-filter=""
      :headers="headers"
      :items="picked"
      :height="$vuetify.display.height - 200"
  >
    <template v-slot:top>
      <div class="pa-3 bg-indigo">
        <v-badge
            :content="picked.length"
        >
          <v-icon size="30">mdi-text-box-outline</v-icon>
        </v-badge>
      </div>
      <v-divider></v-divider>
    </template>
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:no-data>
      <span>EMPTY</span>
    </template>
    <template v-slot:headers></template>


    <template v-slot:bottom>
      <v-divider></v-divider>

    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>