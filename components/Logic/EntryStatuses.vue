<script setup>
const progressFilters = [
    {title: $t('all'), icon: '$menu', filter: {isFrozen: null, isFinished: null, isClosed: null}},
    {title: $t('inProgress'), icon: '$loading', color: 'primary', filter: {isFrozen: null, isFinished: false, isClosed: false}},
    {title: $t('isFrozen'), icon: 'mdi-snowflake', color: 'blue', filter: {isFrozen: true, isFinished: false, isClosed: false}},
    {title: $t('isFinished'), icon: '$success', color: 'success', filter: {isFinished: true, isFrozen: null, isClosed: true}},
];
</script>

<template>
    <slot :statuses="progressFilters"/>
</template>
<style scoped>

</style>