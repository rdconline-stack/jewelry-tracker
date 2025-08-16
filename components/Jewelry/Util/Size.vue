<script
	setup
	lang="ts"
>
const modelValue = defineModel({
	default: null
});
const emit = defineEmits<{
	(e: 'keyup:enter'): void
}>()
</script>

<template>
	<v-text-field
		placeholder="ex:4T,...."
		:label="$t('size')"
		append-inner-icon="mdi-tune-variant"
		v-model="modelValue"
		@keyup.enter="emit('keyup:enter')"
	/>
</template>

<style scoped>

</style>