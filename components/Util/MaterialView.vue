<script setup lang="ts">
interface Props {
    code?: string | null;
    level?: number | null;
    size?: string;
}

const prop = withDefaults(defineProps<Props>(),{
	code: null,
	level: null

});
const getColor = () => {
    if (prop.code === 'k' || prop.code === 'K') {
        return 'warning'
    } else if (prop.code === 's' || prop.code === 'S') {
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
        :color="getColor()"
        :size="size"
    ></v-chip>
</template>

<style scoped>

</style>