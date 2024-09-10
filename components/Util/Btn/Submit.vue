<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	text?: string;
	appendIcon?: string;
	loading?: boolean;
	color?: 'success' | 'indigo' | 'warning' | 'error'
}>(), {
	text: $t('submit'),
	appendIcon: 'mdi-arrow-down-circle',
	loading: false,
	color: 'indigo'
})
const emit = defineEmits<{
	(e: 'submit'): void
}>()
</script>

<template>
	<v-btn
		
		variant="flat"
		:color
		:loading
		:disabled="loading"
		:append-icon="appendIcon"
		:text
		@click="emit('submit')"
	></v-btn>
</template>

<style scoped>

</style>