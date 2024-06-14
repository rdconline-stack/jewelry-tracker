<script setup lang="ts">
const emit = defineEmits(['close'])
const selectedDate = shallowRef<any>({
    start: null,
    end: null,
})


const updateDatePick = (event: any) => {
    let lastIndex = event.length - 1;
    if (event[0]) {
        selectedDate.value = {
            start: event[0].toString(),
            end: event[lastIndex].toString(),
        }
    } else {
        selectedDate.value = {
            start: null,
            end: null,
        }
    }
}
</script>

<template>
    <v-card>
        <v-card-text class="pa-1">
            <v-date-picker
                color="success"
                weeks-in-month="dynamic"
                hide-header
                multiple="range"
                :max="new Date()"
                @update:model-value="updateDatePick"
            ></v-date-picker>
        </v-card-text>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                @click="emit('close', null)"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="tonal"
                :disabled="!selectedDate.start || !selectedDate.end"
                :text="$t('select')"
                color="success"
                @click="emit('close', selectedDate)"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>