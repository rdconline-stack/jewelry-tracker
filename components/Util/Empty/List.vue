<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	title?: string;
	text?: string;
	image?: string;
}>(), {
	title: $t('emptyData'),
	image: '/png/empty-folder.png',
})
</script>

<template>
	<v-empty-state
		min-width="400"
		size="100"
		:image
		class="ma-auto"
	>
		<template #title>
			<div class="text-body-1 py-3">
				{{ title }}
			</div>
		</template>
		<template #text>
			<div class="text-medium-emphasis">{{ text }}</div>
		</template>
	</v-empty-state>
</template>

<style scoped>

</style>