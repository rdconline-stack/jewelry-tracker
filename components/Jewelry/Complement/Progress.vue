<script
	setup
	lang="ts"
>
defineProps<{
	value: number,
	color: string
}>()
</script>

<template>
	<v-progress-circular
		:color
		:model-value="value"
		:rotate="360"
		:size="60"
		:width="10"
	>
		<template #default>
			<slot></slot>
		</template>
	</v-progress-circular>
</template>

<style scoped>

</style>