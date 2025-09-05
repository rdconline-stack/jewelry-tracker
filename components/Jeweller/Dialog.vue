<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close'): void
	(e: 'selected', res: any[]): void
}>();
const title = 'រើសជាង';
const icon = 'account-hard-hat';
const jewellers = ref([])
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close')"
	>
		<template #default>
			<Jeweller v-model="jewellers"/>
		</template>
		<template #submit>
			<v-btn @click="emit('selected', jewellers)">Select</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>