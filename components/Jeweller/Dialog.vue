<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close'): void
}>();
const title = '';
const icon = '';
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close')"
	>
		<template #default>
			<Jeweller/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>