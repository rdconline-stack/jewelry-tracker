<script setup lang="ts">

const submit = inject('submit');
const prop = defineProps(['type'])
const emits = defineEmits(['close']);

const mapType = ref<any>(await useEntryCategoryMap());
console.log(mapType.value[1].title)

</script>

<template>
  <v-card>
    <v-toolbar
        density="compact"
        elevation="5"
    >
      <v-toolbar-title class="text-body-1 font-weight-bold">
        {{ `បង្កើតបញ្ជី ${mapType[type].title}` }}
        <v-icon color="black">{{mapType[type].icon}}</v-icon>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn
          icon=""
          dark
          @click="()=> {
            emits('close');
            submit.picks = [];
            submit.photos = [];
            submit.sendTo = null;
            }"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>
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