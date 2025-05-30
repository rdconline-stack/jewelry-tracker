<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	text?: string
}>(), {
	text: $t('loadingData')
})
</script>

<template>
	<div
		class=" text-center d-flex flex-column align-center ga-3 fill-height pa-auto"
	>
		<v-progress-circular
			size="40"
			indeterminate
		/>
		{{ text }}
	</div>
</template>

<style scoped>

</style>