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
	<!--	<v-menu-->
	<!--		v-model="manu"-->
	<!--		:close-on-content-click="false"-->
	<!--		location="bottom"-->
	<!--	>-->
	<!--		<template #activator="{ props }">-->
	<!--			<v-btn-->
	<!--				v-bind="props"-->
	<!--				block-->
	<!--				height="auto"-->
	<!--				class="my-auto"-->
	<!--			>-->
	<!--				<template #prepend>-->
	<!--					<v-avatar size="40">-->
	<!--						<UtilImage-->
	<!--							:cover="false"-->
	<!--							:src="info?.avatarUrl"-->
	<!--						/>-->
	<!--					</v-avatar>-->
	<!--				</template>-->
	<!--				<template #append>-->
	<!--					{{ info?.fullName }}-->
	<!--				</template>-->
	<!--			</v-btn>-->
	<!--		</template>-->
	<!--	</v-menu>-->
	<v-card
		v-if="card"
		variant="elevated"
		min-width="250"
		:color="isMaster ? 'orange' : 'indigo'"
		:title="info?.fullName"
		:subtitle="info?.roleName"
	>
		<template #append>
			<v-avatar
				size="50"
				class="border"
			>
				<v-img :src="useImageUrl(info?.avatarUrl, 200, 200)"/>
			</v-avatar>
		</template>
		<v-card-actions>
			<v-divider></v-divider>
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