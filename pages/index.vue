<script
	setup
	lang="ts"
>
import {useTheme} from 'vuetify'

definePageMeta({
	layout: false
})
const profile = useState<any>('authProfile', () => {
	return {}
});
const onFetch = async () => {
	const {data} = await $fetch('/api/userProfile');
	if (data) {
		profile.value = data
	}
}
const {name} = useTheme()
const theme = useTheme();

function toggleTheme() {
	theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

await callOnce(async () => {
	await useNotify().list();
	await onFetch();
})
const logout = async () => {
	await $fetch('/api/logout', {method: 'POST'});
	navigateTo('/login/options');
}

</script>
<template>
	<LayoutRouterMenu position="menu"/>
	<dev-only>
		<div class="position-fixed top-0 right-0  rounded pa-2 d-flex flex-row align-center">
			<v-btn
				variant="tonal"
				:icon="name =='light' ? 'mdi-weather-night' : 'mdi-weather-sunny' "
				@click="toggleTheme"
			></v-btn>
		</div>
	</dev-only>
	<div class="position-fixed bottom-0 mb-2 ml-2 rounded">
		<v-card
			v-if="profile"
			variant="elevated"
			min-width="250"
			:color="profile?.isMaster ? 'orange':'primary'"
		>
			<template #prepend>
				<div class="d-flex flex-column">
					<h4>{{ profile?.fullName }}</h4>
					<span>{{ profile?.roleName }}</span>
				</div>
			</template>
			<template #append>
				<v-badge
					color="transparent"
					:model-value="profile.isMaster"
				>
					<template #badge>
						<v-icon
							color="primary"
							size="20"
							icon="mdi-chess-queen"
						/>
					</template>
					<v-avatar
						size="50"
						class="border"
						v-if="profile.avatarUrl"
						:image="useImageUrl(profile.avatarUrl, 200, 200)"
					/>
					<v-avatar
						v-else
						size="50"
						class="border"
						icon="mdi-account-circle-outline"
					/>
				</v-badge>
			</template>
			<v-card-actions>
				<v-btn
					variant="elevated"
					color="white"
					block
					text="Logout"
					@click="logout"
				/>
			</v-card-actions>
		</v-card>
	</div>
</template>


<style scoped></style>