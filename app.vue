<template>
    <NuxtLoadingIndicator/>
    <NuxtLayout>
        <NuxtPage/>
    </NuxtLayout>
    <v-snackbar
            v-model="snackState.show"
            :timeout="snackState.timeout"
            variant="text"
    >
        <v-card >
            <v-alert
                    border="top"
                    :type="snackState.type"
                    :title="snackState.message"
                    variant="outlined"
                    prominent
            >
                <b>{{snackState.errorCode}}: </b>{{snackState.messageData}}
            </v-alert>
        </v-card>
    </v-snackbar>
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
const snackState = useDefaultSnackbar();
</script>