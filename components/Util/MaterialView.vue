<script setup lang="ts">
interface Props {
    code: string;
    level: number;
    size?: string;
}

const props = withDefaults(defineProps<Props>(),{code: null,level:null});
const getColor = (code: string) => {
    if (code === 'k' || code === 'K') {
        return 'warning'
    } else if (code === 's' || code === 'S') {
        return 'grey'
    } else {
        return ''
    }
}
</script>

<template>
    <v-chip
        variant="text"
        class="text-uppercase font-weight-bold text-uppercase"
        :text="`${code}-${level}%`"
        :color="getColor(code)"
        :size="size"
    ></v-chip>
</template>

<style scoped>

</style>