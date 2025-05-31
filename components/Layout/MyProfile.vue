<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	card: boolean
}>(), {
	card: true
})
const profile = useState<any>('authProfile');

const info = ref<any>()
const isMaster = computed(() => {
	if (info.value) {
		return info.value.isMaster
	}
	return false
})
const logout = async () => {
	await $fetch('/api/logout', {method: 'POST'});
	navigateTo('/login/options');
}
onMounted(async () => {
	const {data} = await $fetch('/api/userProfile');
	if (data) {
		info.value = data;
		const p = data.profile;
		const config = data.roleConfig || {};
		const views = [...(config.features || []).map((f: any) => f.id), ...(config.views || []).map((v: any) => v.id)];
		const openAuth = data.isGlobal;
		const authorized = true;
		profile.value = {id: data.id, profile: p, config, views, openAuth, authorized};
	}
	
	
})
</script>

<template>
	<v-card
		v-if="card"
		variant="elevated"
		min-width="250"
		:color="isMaster ? 'orange' : 'indigo'"
	>
		<template #prepend>
			<div class="d-flex flex-column">
				<h4>{{ info?.fullName }}</h4>
				<span>{{ info?.roleName }}</span>
			</div>
		</template>
		<template #append>
			<v-badge
				
				color="transparent"
				:model-value="info.isMaster"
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
				>
					<v-img :src="useImageUrl(info?.avatarUrl, 200, 200)"/>
				</v-avatar>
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
	<v-chip
		v-if="!card"
		size="large"
		label
		:text="info?.fullName"
		:append-avatar="useImageUrl(info?.avatarUrl, 200, 200)"
	/>
</template>

<style scoped>

</style>