<script setup lang="ts">
const props = defineProps(['foobar'])

console.log(props.foobar)
</script>
<template>
    Hi we are child
    <v-text-field />
</template>
