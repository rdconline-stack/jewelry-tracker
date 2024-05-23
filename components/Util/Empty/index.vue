<script setup lang="ts">
withDefaults(defineProps<{
    image?: string;
    title?: string;
    text?: string;
	size?: number;
	width?:number;
}>() , {
	size: 200,
	width: 250,
})
</script>

<template>
    <v-empty-state
	    class="primary cursor-help ma-0 pa-0 pb-3"
	    color="success"
	    :image="image || '/no-data-search.jpg'"
        :size="size"
        :text-width="width"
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