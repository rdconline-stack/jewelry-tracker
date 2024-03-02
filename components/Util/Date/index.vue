<script setup lang="ts">
import {useDateFormat, useTimeAgo} from "@vueuse/core";

interface Props {
  title?: string;
  width?: number;
}

const props = defineProps<Props>();
const start = ref<any>(null);
const startDateInFormat = ref<any>();
const emit = defineEmits(['select']);
const onPicked = () => {
  startDateInFormat.value = useDateFormat(start, 'DD/MMM/YYYY').value;
  emit('select', {
    start
  });
}
</script>

<template>
  <v-sheet
      :width="width || 270"
      min-width="270"
  >
    <v-text-field
        variant="outlined"
        density="comfortable"
        label="កាលបរិច្ឆេទ"
        class="font-weight-bold"
        v-model="startDateInFormat"
        hide-details
        clearable
        @click:clear="arg => {
          start = null
        }"
    >
      <template #prepend>
        <v-dialog
            width="auto"
            persistent
        >
          <template #activator="{props}">
            <v-btn
                variant="tonal"
                color="indigo"
                icon="mdi-calendar"
                v-bind="props"
                @click="()=> {
                  start=null;
                }"
            ></v-btn>
          </template>
          <template #default="{isActive}">
            <v-card class="pa-0">
              <v-card-title class="text-body-1 font-weight-bold text-indigo">
                {{ title || 'ជ្រើសរើសកាលបរិច្ឆេទ' }}
              </v-card-title>
              <v-divider></v-divider>
              <v-date-picker
                  color="indigo"
                  hide-header
                  show-adjacent-months
                  @update:model-value="arg => {
                    start = arg[0]
                  }"
              >

              </v-date-picker>
              <v-divider></v-divider>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                    variant="flat"
                    text="Ok"
                    color="indigo"
                    :disabled="start === null"
                    @click="()=> {
                      isActive.value = false;
                      onPicked();
                    }"
                ></v-btn>
              </v-card-actions>
            </v-card>
          </template>
        </v-dialog>
      </template>
    </v-text-field>
  </v-sheet>
</template>

<style scoped>

</style>