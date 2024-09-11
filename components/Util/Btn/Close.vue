<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close'): void
}>()
</script>

<template>
	<v-btn
		:text="$t('close')"
		@click="emit('close')"
	></v-btn>
</template>

<style scoped>

</style>