<script setup lang="ts">
onBeforeMount(()=>{
    console.log('Child Before Mount');
})
onMounted(()=>{
    console.log('Child Mounted');
})
onBeforeUpdate(()=>{
   if(this){
       console.log('Child Before Update');
   }
})
onUpdated(()=>{
    console.log('Child Updated');
})
onBeforeUnmount(()=> {
    console.log('Child Before Unmount');
})
onUnmounted(()=> {
    console.log('Child Unmounted');
})
</script>

<template>
<div>Child Components!</div>
</template>

<style scoped>

</style>