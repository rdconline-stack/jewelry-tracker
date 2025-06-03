<script
	setup
	lang="ts"
>

withDefaults(defineProps<{
	card: boolean
}>(), {
	card: true
})
const profile = useState<any>('authProfile', () => {
	return {}
});

const info = ref<any>()
const logout = async () => {
	await $fetch('/api/logout', {method: 'POST'});
	navigateTo('/login/options');
}
const onFetch = async () => {
	const {data} = await $fetch('/api/userProfile');
	if (data) {
		profile.value = data
	}
}
await callOnce(async () => {
	await onFetch();
})
</script>

<template>
	<v-card
		v-if="card"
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
	<template
		v-else
	>
		<v-chip
			size="large"
			label
			:text="profile?.fullName"
			:append-avatar="useImageUrl(profile?.avatarUrl, 200, 200)"
		></v-chip>
	</template>
</template>

<style scoped>

</style>