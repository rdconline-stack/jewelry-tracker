<script
	setup
	lang="ts"
>
const selectedHandler = ref();
const emit = defineEmits<{
	(e: 'close', item?: any): void
}>();
onMounted(() => {
	useUser().list()
})
</script>

<template>
	<UtilDialogCard
		:title="$t('selectCastHandleBy')"
		icon="account-tag-outline"
		@close="emit('close')"
	>
		<UtilUserPickable v-model:selected-user="selectedHandler"/>
		<template #submit>
			<v-btn
				variant="flat"
				:text="$t('pick')"
				:disabled="!selectedHandler || selectedHandler.length === 0"
				@click="emit('close', selectedHandler[0])"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>