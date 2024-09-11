<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	text?: string
}>(), {text: $t('close')})
const emit = defineEmits<{
	(e: 'close'): void
}>()
</script>

<template>
	<v-btn
		color="primary"
		:text
		@click="emit('close')"
	></v-btn>
</template>

<style scoped>

</style>