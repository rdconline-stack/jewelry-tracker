<script setup lang="ts">

</script>

<template>
  <v-dialog width="auto">
    <template v-slot:activator="{props}">
      <v-badge content="0">
        <v-btn
            text="upload រូបភាព"
            append-icon="mdi-image-plus"
            variant="tonal"
            v-bind="props"
        ></v-btn>
      </v-badge>
    </template>
    <template v-slot:default>
      <v-card width="400">
        <v-card-title class="text-body-1 font-weight-bold">Upload រូបភាព</v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
          <v-sheet height="200" border class="align-center d-flex justify-center">
            <v-btn
                block=""
                class="h-100"
            >
              hello
            </v-btn>
          </v-sheet>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-btn block="">submit</v-btn>
        </v-card-actions>

      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

</style>