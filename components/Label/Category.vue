<script setup lang="ts">
interface Props {
    id: Number;
    size?: 'small'| 'default' | 'large';
}

const props = defineProps<Props>()
const categoryMap = useState('entryCategoryMap');

</script>

<template>
    <v-chip
        variant="elevated"
        label
        v-if="id"
        class="font-weight-bold"
        :size="size"
        :text="categoryMap[id]?.title"
        :append-icon="categoryMap[id]?.icon"
        :color="categoryMap[id]?.color"
    ></v-chip>
</template>

<style scoped>

</style>