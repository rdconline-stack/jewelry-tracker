<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	text?: string,
	color?: 'success' | 'warning' | 'info' | 'primary'
}>(), {
	color: 'primary',
	text: $t('loadingData')
})
</script>

<template>
	<div
		class=" text-center d-flex flex-column align-center ga-5 py-10"
	>
		<v-progress-circular
			:color
			size="40"
			indeterminate
		/>
		<span :class="`text-${color}`">{{ text }}</span>
	</div>
</template>

<style scoped>

</style>