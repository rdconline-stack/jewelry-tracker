<script setup lang="ts">
interface Props {
    id: number;
    size?: 'small'| 'default' | 'large';
}
defineProps<Props>();
</script>

<template>
    <LogicEntryCategory
        :id="id"
        #="{title, icon, color}"
    >
        <v-chip
            variant="elevated"
            label
            v-if="id"
            class="font-weight-bold"
            :size="size"
            :text="title"
            :append-icon="icon"
            :color="color"
        ></v-chip>
    </LogicEntryCategory>
</template>

<style scoped>

</style>