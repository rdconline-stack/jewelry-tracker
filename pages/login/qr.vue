<template>
    <h1>Logging in...</h1>
</template>

<script setup>
    definePageMeta({
        middleware: "auth"
    })
    const redirect = useState('redirect');
    if(redirect.value) {
        navigateTo(redirect.value);
    }
</script>

<style scoped>

</style>