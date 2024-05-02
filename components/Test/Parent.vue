<script setup lang="ts">

const showChild = ref(false);
onBeforeMount(()=>{
    console.log('Parent Before Mount');
})
onMounted(()=>{
    console.log('Parent Mounted');
})
onBeforeUpdate(()=>{
    console.log('Parent BeforeUpdate');
})
onUpdated(()=>{
    console.log('Parent Updated');
})
onBeforeUnmount(()=> {
    console.log('Parent Before Unmount');
})
onUnmounted(()=>{
    console.log('Parent Unmounted');
})

</script>

<template>
    <v-card>
        <v-card-item>
            <div>Parent Component :</div>
            <v-btn @click="showChild = !showChild">Show Child</v-btn>
            <TestChild v-if="showChild"></TestChild>
        </v-card-item>
    </v-card>
</template>

<style scoped>

</style>