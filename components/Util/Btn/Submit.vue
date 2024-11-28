<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	disabled?: boolean,
	text?: string;
	appendIcon?: string;
	loading?: boolean;
	color?: 'success' | 'indigo' | 'warning' | 'error'
}>(), {
	text: $t('submit'),
	appendIcon: 'mdi-arrow-down-circle',
	loading: false,
	color: 'indigo',
	disabled: false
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
		:disabled
		:append-icon="appendIcon"
		:text
		@click="emit('submit')"
	></v-btn>
</template>

<style scoped>

</style>