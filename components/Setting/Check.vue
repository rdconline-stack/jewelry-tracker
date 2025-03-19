<script
	setup
	lang="ts"
>
const modelValue = defineModel<boolean>('value', {
	required: true,
	default: false
})
</script>

<template>
	<v-icon
		color="success"
		icon="mdi-check-circle"
		v-if="modelValue"
	></v-icon>
	<v-icon
		color="error"
		icon="mdi-close-circle"
		v-if="!modelValue"
	></v-icon>
</template>

<style scoped>

</style>