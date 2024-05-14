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
const snackbar: Ref<boolean> = ref(false);
const snackState = useDefaultSnackbar();
const timeout = ref(2000);
watch(snackState, () => {
	if (snackState.value.method && snackState.value.method !== 'GET') {
		snackbar.value = true;
		setTimeout(() => {
			snackbar.value = false;
		}, timeout.value);
	}
});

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
				<LayoutMyProfile />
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
