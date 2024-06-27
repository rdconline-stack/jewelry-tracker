<script setup lang="ts">
import {useDateFormat} from "@vueuse/core";

interface Props {
    title?: string;
    width?: number;
    disabled?: boolean;
}

const props = defineProps<Props>();
const fullDateRange = ref<any>();
const start = ref<any>(null);
const end = ref<any>(null);
const emit = defineEmits(['select']);


const onPicked = () => {
    fullDateRange.value = `${useDateFormat(start, 'DD/MM/YYYY').value} - ${useDateFormat(end, 'DD/MM/YYYY').value}`;
    emit('select', {
        start,
        end
    })
}
</script>

<template>
    <v-sheet
        :width="width || 370"
        min-width="325"
        class="bg-transparent"
    >
        <v-text-field
            variant="outlined"
            density="comfortable"
            label="កាលបរិច្ឆេទ"
            class="font-weight-bold"
            v-model="fullDateRange"
            hide-details
            clearable
            :disabled="disabled || false"
            @click:clear="arg => {
          start = null
          end = null
        }"
        >
            <template #prepend>
                <v-dialog
                    width="auto"
                    persistent
                >
                    <template #activator="{props}">
                        <div class="mr-n4">
                            <v-btn
                                variant="tonal"
                                color="indigo"
                                icon="mdi-calendar-weekend-outline"
                                :disabled="disabled || false"
                                v-bind="props"
                                @click="()=> {
                      start=null;
                      end = null;
                    }"
                            ></v-btn>
                        </div>
                    </template>
                    <template #default="{isActive}">
                        <v-card class="pa-0">
                            <v-card-title class="text-body-1 font-weight-bold text-indigo">
                                {{ title || 'ជ្រើសរើសកាលបរិច្ឆេទជា រយះពេល' }}
                            </v-card-title>
                            <v-divider></v-divider>
                            <v-date-picker
                                :multiple="'range'"
                                color="indigo"
                                hide-header
                                show-adjacent-months
                                @update:model-value="arg => {
                    start = arg[0]
                    end = arg[arg.length - 1]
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
                                    :disabled="start === null || end === null"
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