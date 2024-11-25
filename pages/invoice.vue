<script
	setup
	lang="ts"
>

const {back} = useRouter()
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				color="indigo"
				prepend-icon="mdi-arrow-left-circle"
				variant="tonal"
				rounded
				:text="$t('back')"
				@click="back"
			/>
			<div>{{ $t('invoice') + $t('management') }}</div>
		</template>
		<template #append>
		
		
		</template>
	</v-toolbar>
	<NuxtPage/>

</template>

<style scoped>

</style>