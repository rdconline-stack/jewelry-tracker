<template>
    <h1 >Loading...</h1>
</template>

<script setup>
definePageMeta({
    middleware: "auth",
    layout: "empty"
});
const redirect = useState('redirect');
if(redirect.value) {
    navigateTo(redirect.value);
}
</script>

<style scoped>

</style>