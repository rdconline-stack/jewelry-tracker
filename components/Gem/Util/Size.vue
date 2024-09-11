<script
	setup
	lang="ts"
>
defineProps<{
	isEqually: boolean
}>()
const length = defineModel<number>('length')
const width = defineModel<number>('width')
</script>

<template>
	<div class="d-flex flex-row align-center ga-2">
		<v-responsive
			class="pt-5"
			min-width="150"
			max-width="150"
		>
			<v-text-field
				active
				density="comfortable"
				:label="$t('length')"
				variant="outlined"
				v-model="length"
				suffix="mm"
				hide-spin-buttons
			/>
		</v-responsive>
		<v-responsive
			class="pt-5"
			min-width="150"
			max-width="150"
		>
			<v-text-field
				:disabled="isEqually"
				active
				density="comfortable"
				:label="$t('width')"
				variant="outlined"
				v-model="width"
				suffix="mm"
				hide-spin-buttons
			/>
		</v-responsive>
	</div>
</template>

<style scoped>

</style>