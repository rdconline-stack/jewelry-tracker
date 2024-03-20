<template>
    <v-chip
            label
            variant="flat"
            :density="density || 'default'"
            :color="materialCode === 'K' ? 'orange' : 'grey' "
            class="font-weight-bold text-shades-white"
            :text="materialCode +' - '+netLevel+'%'"
    >
    </v-chip>
</template>

<script setup>
defineProps([
    'materialCode',
    'netLevel',
    'density'
])
</script>

<style scoped>

</style>