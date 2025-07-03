<script
	setup
	lang="ts"
>
const modelValue = defineModel('model-value', {
	required: true,
	default: false
})
</script>

<template>
	<v-checkbox
		hide-details
		density="comfortable"
		v-model="modelValue"
	>
		<template #label>
			<div
				class="d-flex flex-row align-end"
				:class="modelValue ? 'text-primary font-weight-bold' : ''"
			>
				<span>{{ $t('myEntry') }}</span>
				<v-icon
					size="small"
					icon="$my-entry"
				/>
			</div>
		</template>
	</v-checkbox>
</template>

<style scoped>

</style>