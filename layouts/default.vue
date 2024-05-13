<script lang="ts" setup>

const menu: Ref<any[]> = ref([
	{
		title: $t('entry'),
		icon: 'mdi-note-text-outline',
		link: '/entry'
	},
	{
		title: $t('entryDetail'),
		icon: 'mdi-tray-full',
		link: '/entry/detail'
	},
	{
		title: $t('material'),
		icon: 'mdi-gold',
		link: '/material/accounts'
	},
	{
		title: $t('jewelry'),
		icon: 'mdi-string-lights',
		link: '/jewelry'
	},
	{
		title: $t('report'),
		icon: 'mdi-chart-bar-stacked',
		link: '/report'
	},
	{
		title: 'Test-Lab',
		icon: 'mdi-hand-coin',
		link: '/test'
	},
	{
		title: $t('setting'),
		icon: 'mdi-cogs',
		link: '/setting'
	}
])
const profile = useState<any>('authProfile');
const fullNameProfile = ref<string>('')
const snackbar: Ref<boolean> = ref(false);
const snackState = useDefaultSnackbar();
const timeout = ref(2000);
const manu = ref(false);
watch(snackState, () => {
	if (snackState.value.method && snackState.value.method !== 'GET') {
		snackbar.value = true;
		setTimeout(() => {
			snackbar.value = false;
		}, timeout.value);
	}
});
const logout = async () => {
	await $fetch('/api/logout', {method: 'POST'});
	navigateTo('/login/options');
}
onMounted(async () => {
	const {data} = await $fetch('/api/userProfile');
	if(data) {
		const p = data.profile;
		const config = data.roleConfig || {};
		const views = [...(config.features || []).map((f: any) => f.id), ...(config.views || []).map((v: any) => v.id)];
		const openAuth = data.isGlobal;
		const authorized = true;
		profile.value = {id: data.id, profile: p, config, views, openAuth, authorized};
	}
	if (profile.value) {
		fullNameProfile.value = profile?.value.profile?.firstname + profile?.value.profile?.lastname;
	}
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
				<v-btn variant="tonal" icon="mdi-home" :href="useRuntimeConfig().public.mainAppLink"></v-btn>
			</template>
			<template v-slot:append>
				<template v-for="m in menu">
					<v-btn
						variant="text"
						:prepend-icon="m.icon"
						:text="m.title"
						:to="m.link"
					></v-btn>&nbsp;
				</template>
				<v-divider vertical class="mx-3"></v-divider>
				<v-menu
					v-model="manu"
					:close-on-content-click="false"
					location="bottom"
				>
					<template #activator="{ props }">
						<v-btn
							variant="tonal"
							v-bind="props"
						>
							<template #prepend>
								<v-avatar size="35">
									<UtilImage
										:cover="false"
										:src="profile?.profile?.coverbackground"/>
								</v-avatar>
							</template>
							<template #append>
								{{ fullNameProfile }}
							</template>
						</v-btn>
					</template>
					<v-card min-width="200">
						<v-list>
							<v-list-item>
								<template #prepend>
									<v-avatar size="50">
										<UtilImage
											:cover="false"
											:src="profile?.profile?.coverbackground"/>
									</v-avatar>
								</template>
								<template #append>
									{{ fullNameProfile }}
								</template>
							</v-list-item>
						</v-list>
					</v-card>
				</v-menu>
				<v-divider vertical class="mx-3"></v-divider>
				<div>
					<UtilLanguage/>
				</div>
			</template>
		
		</v-app-bar>
		<v-main>
			<slot></slot>
			<v-snackbar
				v-model="snackbar"
				:timeout="timeout"
				:color="snackState.color"
				variant="elevated"
			>
				{{ snackState.message }}
			</v-snackbar>
		</v-main>
	
	</v-layout>
</template>

<style scoped></style>
