<script setup lang="ts">
defineProps<{name: string}>()
const emit = defineEmits(['close'])
</script>

<template>
<v-card>
    <v-card-title class="text-body-2">{{$t('filter')}}</v-card-title>
    <v-card-text>
        {{name}}
    </v-card-text>
    <v-card-actions>
        <v-btn
            @click="emit('close', 'emited')"
        >close</v-btn>
    </v-card-actions>
</v-card>
</template>

<style scoped>

</style>