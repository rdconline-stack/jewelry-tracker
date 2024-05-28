<script setup lang="ts">
const model = ref(null)
</script>

<template>
    <v-card>
        hi
        <v-card-text>
            <v-date-picker
                multiple="range"
                show-adjacent-months
            ></v-date-picker>
        </v-card-text>
    </v-card>
</template>

<style scoped>

</style>