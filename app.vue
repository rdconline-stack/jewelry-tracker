<template>
    <NuxtLoadingIndicator/>
    <NuxtLayout>
        <NuxtPage/>
    </NuxtLayout>
</template>
<style>
html {
    overflow-y: auto;
}
</style>
<script setup lang="ts">
useHead({
    htmlAttrs: {
        lang: 'en'
    },
    title: $t('title'),
    titleTemplate: title => title !== '' ? `${title} . Fixing ` : title,
    link: [
        {
            rel: 'icon',
            type: 'image/webp',
            href: '/technician.webp',
        },
    ],
})
</script>