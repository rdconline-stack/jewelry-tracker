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
    title: $t('appTitle'),
    titleTemplate: title => title !== '' ? `${title} . Fixing ` : title,
    link: [
        {
            rel: 'icon',
            type: 'image/webp',
            href: '/technician.webp',
        },
    ],
})
useSeoMeta({
    description: 'សេវាកម្ម RD Jewelry',
    ogTitle: 'RD Jewelry',
    ogDescription: 'Jewelry Service',
    ogImage: useImageUrl('company/RDJ-BLUE.png', 200, 200),
    ogUrl: '[og:url]',
    twitterTitle: 'RD Jewelry',
    twitterDescription: 'សេវាកម្ម RD Jewelry',
    twitterImage: useImageUrl('company/RDJ-BLUE.png', 200, 200),
    twitterCard: 'summary'
})
</script>