<script
	setup
	lang="ts"
>

const param = useRoute()
const holders = useState<any[]>('holders', () => {
	return []
});
const holderId = computed(() => param.params.holder)
const selectedAccount = computed(() => holders.value.find(item => item.userId == holderId.value));
const items = computed(() => {
	if (param.params.holder) {
		return [
			{
				isSelected: false,
				title: $t('accounts'),
				route: 'material-accounts',
			},
			{
				isSelected: true,
				title: `${selectedAccount.value?.fullName ? selectedAccount.value?.fullName : ''}`,
				avatarUrl: selectedAccount.value?.avatarUrl ? selectedAccount.value?.avatarUrl : '',
				route: `holder-${param.params.holder}`,
			},
		]
	} else {
		return [
			{
				isSelected: false,
				title: $t('accounts'),
				route: 'material-accounts',
			},
		]
	}
})
const route = (name: string) => {
	navigateTo({
		name: name,
	})
}
</script>

<template>
	<v-breadcrumbs
		density="compact"
		:items="items"
	>
		<template
			#item="{ item }"
		>
			<v-chip
				:variant="item.isSelected ? 'tonal' : 'text'"
				@click="route(item.route)"
			>
				<template #prepend>
					<div :class="item.isSelected ? 'font-weight-bold text-indigo': ''">{{ item.title }}</div>
				</template>
				<template #append>
					<v-avatar
						v-if="item.avatarUrl"
						class="ml-2"
						:image="useImageUrl(item.avatarUrl, 200,200)"
					/>
				</template>
			</v-chip>
		</template>
	</v-breadcrumbs>
	<v-divider></v-divider>
	<NuxtPage/>

</template>

<style scoped>

</style>