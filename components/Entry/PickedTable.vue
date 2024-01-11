<script setup lang="ts">
const headers = ref([
  {align: 'start', key: 'index', sortable: false},
  {align: 'end', key: 'code', sortable: false},
  {align: 'center', key: 'photo', sortable: false},
  {align: 'end', key: 'weight', sortable: false},
  {align: 'end', key: 'action', sortable: false},

])
const submit = inject('submit');
const onRemove = (i: number) => {
  submit.value.jewelries.splice(i, 1)
}
</script>

<template>
  <v-data-table-virtual
      no-filter=""
      :headers="headers"
      :items="(submit.jewelries || [])"
      :height="$vuetify.display.height - 200"
  >
    <template v-slot:top>
      <div class="pa-3 bg-indigo">
        <v-badge
            :content="submit.jewelries?.length"
        >
          <v-icon size="30">mdi-text-box-outline</v-icon>
        </v-badge>
      </div>
      <v-divider></v-divider>
    </template>
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.action="{item, index}">
      <v-btn
          append-icon="mdi-cancel"
          @click="onRemove(index)"
      >
      </v-btn>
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