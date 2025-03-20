<script
	setup
	lang="ts"
>
const props = withDefaults(defineProps<{
	reasons: any[],
	disabled?: boolean,
}>(), {
	disabled: false,
})
const reasons = computed(() => props.reasons.concat("other"))
const currentValue = ref(null);
const otherValue = ref(null);
const modelValue = defineModel<string | null>('value', {
	default: null,
	required: true
});
watchEffect(() => {
	if (currentValue.value !== 'other') {
		modelValue.value = currentValue.value;
	} else {
		modelValue.value = otherValue.value;
	}
})

</script>

<template>
	<v-select
		:disabled
		:label="$t('reason')"
		:items="reasons"
		clearable
		v-model="currentValue"
	></v-select>
	<v-textarea
		hide-details
		rows="2"
		color="error"
		:label="$t('anotherReason')"
		:disabled="currentValue != 'other'"
		v-model="otherValue"
	/>

</template>

<style scoped>

</style>