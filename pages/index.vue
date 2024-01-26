<script setup lang="ts">

const dialog = ref(false);

const submit = ref<any>({
  sendTo: null,
  photos: [],
  picks: [],
});

provide('submit', submit);

</script>

<template>
  <div class="d-flex flex-row justify-space-between align-center pr-2">
    <EntryFilter />
    <div>

    </div>
    <v-dialog
          v-model="dialog"
          fullscreen
          :scrim="false"
          transition="dialog-bottom-transition"
      >
        <template v-slot:activator="{props}">
          <v-btn v-bind="props" prepend-icon="mdi-plus" text="add list" color="indigo" variant="flat"
                 size="large"></v-btn>
        </template>
        <v-card>
          <v-toolbar
              density="comfortable"
          >
            <v-btn
                icon=""
                dark
                @click="()=> {
                          dialog = false;
                          submit.picks = [];
                          submit.photos = [];
                          submit.sendTo = null;
                        }"
            >
              <v-icon>mdi-close</v-icon>
            </v-btn>
            <v-toolbar-title class="text-body-1">បង្កើតបញ្ជីជាង</v-toolbar-title>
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
      </v-dialog>
  </div>
  <v-divider></v-divider>
  <EntryTable/>
</template>

<style scoped>
</style>