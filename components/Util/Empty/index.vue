<script setup lang="ts">
withDefaults(defineProps<{
    image?: string;
    title?: string;
    text?: string;
	size?: number;
	width?:number;
    opacity?: number;
}>() , {
	size: 200,
	width: 250,
    text: '',
    opacity: 100
})
</script>

<template>
    <v-empty-state
	    class="primary cursor-help ma-0 pa-0 pb-3 indigo"
        :class="`opacity-${opacity}`"
        :size="size"
        :text-width="width"
    >
        <template #media>
            <v-img
                height="100"
                :src="image || '/no-data-search.jpg'"
            />
        </template>
        <template v-slot:title>
            <div class="text-h6 text-high-emphasis">{{title || 'Empty in drafts'}}</div>
        </template>
        
        <template v-slot:text>
            <div class="text-body-1">{{text}}</div>
        </template>
    </v-empty-state>
</template>

<style scoped>

</style>