<script setup lang="ts">

const emit =  defineEmits(['search'])
const onCreateHolder = async (userId: number) => {
    const res = await useMaterial().upsertHolder({
        userId: userId, isActive: true
    });
    if(res){
        emit('search')
    }
}

</script>

<template>
</template>

<style scoped>

</style>