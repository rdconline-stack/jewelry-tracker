<script
	setup
	lang="ts"
>
const routeToAdd = () => {
	navigateTo({
		name: 'entries-close-add'
	})
}
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<span class="text-body-1 font-weight-bold">{{ $t('close') + $t('entry') + $t('jeweller') }}</span>
		</template>
		<template #append>
			<v-btn
				variant="flat"
				color="indigo"
				append-icon="mdi-plus"
				@click="routeToAdd"
			>{{ $t('create') + $t('close') + $t('entry') }}
			</v-btn>
		</template>
	</v-toolbar>
</template>

<style scoped>

</style>