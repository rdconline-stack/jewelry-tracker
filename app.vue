<template>
	<NuxtLoadingIndicator/>
	<NuxtLayout>
		<NuxtPage keepalive/>
	</NuxtLayout>
	<v-snackbar
		v-model="snackState.show"
		:timeout="snackState.timeout"
		variant="text"
	>
		<v-card>
			<v-alert
				border="top"
				:type="snackState.type"
				:title="snackState.message"
				variant="outlined"
				prominent
			>
				<b>{{ snackState.errorCode }}: </b>{{ snackState.messageData }}
			</v-alert>
		</v-card>
	</v-snackbar>
    <v-dialog persistent v-model="snackState.versionUpdate" width="auto">
        <v-banner
            color="warning"
            icon="mdi-update"
            lines="one"
        >
            <template v-slot:text>
                {{$t('availableUpdate')}}
            </template>

            <template v-slot:actions>
                <v-btn @click="onRefresh">
                    Refresh
                </v-btn>
            </template>
        </v-banner>
    </v-dialog>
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
	titleTemplate: (title: TitleTemplate) => {
		if (title) {
			return useRuntimeConfig().public.ENV !== 'prod' ? `dev? ${title}` : title
		}
		return ''
	},
	link: [
		{
			rel: 'icon',
			type: 'image/webp',
			href: useRuntimeConfig().public.ENV !== 'prod' ? `/developer.webp` : '/technician.webp',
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
const onRefresh = () => {
    window.location.reload()
}
</script>