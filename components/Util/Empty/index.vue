<script setup lang="ts">
defineProps<{
    image?: string;
    title?: string;
    text?: string;
}>()
</script>

<template>
    <v-empty-state
        class="cursor-help"
        :image="image || 'https://i.pinimg.com/564x/f8/99/78/f8997879fe9228ecf1b6e1b47ccb6370.jpg'"
        size="200"
        text-width="250"
    >
        <template v-slot:media>
            <v-img class="mb-8"></v-img>
        </template>
        
        <template v-slot:title>
            <div class="text-h6 text-high-emphasis">{{title || 'Empty in drafts'}}</div>
        </template>
        
        <template v-slot:text>
            <div class="text-body-1">{{text || 'Check again!'}}</div>
        </template>
    </v-empty-state>
</template>

<style scoped>

</style>