<script setup lang="ts">

const submit = inject<any>('submit');
const prop = defineProps(['type'])
const emits = defineEmits(['close']);

const mapType = ref<any>(await useEntryCategoryMap());
const closeDialog = () => {
  emits('close');
  submit.value.picks = [];
  submit.photos = [];
  submit.sendTo = null;
}
</script>

<template>
  <v-card>
    <v-toolbar
        density="compact"
        elevation="5"
        :color="mapType[type].color"
    >
      <v-btn
          icon=""
          dark
          @click="closeDialog"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>
      <v-toolbar-title class="text-body-1 font-weight-bold">
        {{ `បង្កើតបញ្ជី ${mapType[type].title}` }}
        <v-icon>{{mapType[type].icon}}</v-icon>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-items>

      </v-toolbar-items>
    </v-toolbar>
    <v-row dense class="ma-0">
      <v-col cols="7">
        <JewelryAvailableTable/>
      </v-col>
      <v-col>
        <EntryPickedTable/>
      </v-col>
    </v-row>
  </v-card>
</template>

<style scoped>

</style>