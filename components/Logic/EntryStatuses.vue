<script setup>
import {entryStatuses} from '~/types/utilities-filter';
</script>

<template>
    <slot :statuses="entryStatuses"/>
</template>
<style scoped>

</style>