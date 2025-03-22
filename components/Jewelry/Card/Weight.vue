<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	item: any,
	width?: number
}>(), {
	width: 200
})
</script>

<template>
	<v-card
		:width
		border
		class="pa-1 d-flex flex-column align-start"
	>
		<pre>{{ $t('weightInit') }}</pre>
		{{ item.Init }}
	</v-card>
</template>

<style scoped>

</style>