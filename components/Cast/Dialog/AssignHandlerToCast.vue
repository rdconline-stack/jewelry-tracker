<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'close', item?: any): void
}>();


const selectedHandler = ref<any[]>([])
const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	const res = await useCast().assignHandler(
		{
			id: prop.item.id,
			handleStaffId: selectedHandler.value[0].id,
			handleStaffName: selectedHandler.value[0].fullName,
		},
	);
	if (res) {
		emit('close', res)
	}
	loading.value = false;
}

</script>

<template>
	<UtilDialogCard
		:title="$t('assignHandlerToCast')"
		icon="account-tag"
		@close="emit('close')"
	>
		<UtilUserPickable v-model:selected-user="selectedHandler"/>
		<template #submit>
			<v-btn
				:disabled="loading || selectedHandler.length === 0"
				variant="flat"
				append-icon="mdi-clipboard-text"
				:loading
				:text="$t('assign')"
				@click="onSubmit"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>