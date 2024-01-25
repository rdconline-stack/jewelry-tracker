<script setup lang="ts">
import {SubmitListData} from "~/utils/base";

const dialog = ref(false);

const submit = ref<SubmitListData>();

provide('submit', submit);

</script>

<template>
  <EntryFilter>
    <template #default>
      <v-sheet class="flex-fill text-end">
        <v-dialog
            v-model="dialog"
            fullscreen=""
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
                  @click="() => {
                  dialog = false;
                  // submit.value = null;
                }"
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
              <v-toolbar-title class="text-body-1">បង្កើតបញ្ជីជាង</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-toolbar-items>

              </v-toolbar-items>
            </v-toolbar>
            <v-row dense="" class="ma-0">
              <v-col cols="7">
                <JewelryAvailableTable />
              </v-col>
              <v-col>
<!--                <EntryPickedTable/>-->
              </v-col>
            </v-row>
          </v-card>
        </v-dialog>
      </v-sheet>
    </template>
  </EntryFilter>
  <!--  filter-->

  <v-divider></v-divider>
  <EntryTable/>
</template>

<style scoped>
</style>