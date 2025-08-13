<script
	setup
	lang="ts"
>
defineProps<{
	text?: string;
}>()
</script>

<template>
	<v-empty-state
		min-width="400"
		image="/png/empty-folder.png"
	>
		<template #title>
			<span class="text-body-1 font-weight-bold">
				Empty Data!
			</span>
		</template>
		<template #text>
			<div class="text-medium-emphasis">{{ text }}</div>
		</template>
		<template #actions></template>
	</v-empty-state>
</template>

<style scoped>

</style>