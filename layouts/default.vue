<script
	lang="ts"
	setup
>
import {useOnline} from '@vueuse/core'

const online = useOnline();


onMounted(async () => {
	await useNotify().list();
	await useCustomer().list();
	await useJewelry().categories();
})

</script>


<template>
	<v-layout>
		<v-app-bar
			color="primary"
			density="compact"
			elevation="1"
		>
			<template v-slot:prepend>
				<v-btn
					variant="tonal"
					icon="mdi-home"
					:href="useRuntimeConfig().public.mainAppLink"
				></v-btn>
			</template>
			<template v-slot:append>
				<client-only>
					<v-btn
						icon="mdi-dots-grid"
						to="/"
					></v-btn>
					<LayoutRouterMenu position="toolbar"/>
				</client-only>
				<v-divider
					vertical
					class="mx-3"
				></v-divider>
				<LayoutMyProfile :card="false"/>
				<v-divider
					vertical
					class="mx-3"
				></v-divider>
				<div>
					<UtilLanguage/>
				</div>
			</template>
		
		</v-app-bar>
		<v-main>
			<slot></slot>
		</v-main>
		<v-alert
			class="position-fixed bottom-0"
			color="red"
			border="start"
			icon="mdi-wifi-off"
			variant="tonal"
			v-if="!online"
		>
			Network Disconnected
		</v-alert>
	</v-layout>
</template>

<style scoped></style>
