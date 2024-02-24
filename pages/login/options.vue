<template>
    <v-container class="d-flex justify-center">
        <v-card max-width="500" elevation="0">
            <h1 class="text-primary">You don't have enough credentials to visit</h1>
            <h2 class="text-primary">Choose your credentials options</h2>
            <div class="d-flex flex-column ">
                <div class="d-flex pa-5 justify-space-between">
                    Goto <v-btn color="secondary" variant="elevated" :href="authPage">login page</v-btn>
                </div>
<!--                <div class="d-flex align-center justify-space-between pa-5">-->
<!--                    OR <QrPicker variant="stream" @valueDetected="onDetected"/>-->
<!--                </div>-->
            </div>
        </v-card>
    </v-container>
</template>

<script setup>
    definePageMeta({
        layout: "empty"
    })
    const authPage = useRuntimeConfig().public.authAPI;
    const onDetected = (cred) => {
        navigateTo(`/login/qr?${cred}`);
    }
</script>

<style scoped>

</style>