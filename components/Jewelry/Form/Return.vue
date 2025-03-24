<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>();
const loading = ref(false);
const submit = ref<any>({
	jewelryCode: prop.item.code,
	updatedPhotoUrl: null,
	photoUrls: null,
	updatedWeight: null,
	isFinished: false,
	isShellWeightUpdate: true,
	note: null,
});
const onSubmit = async () => {
	loading.value = true;
	const res = await useJewelry().setProductionStatus(submit.value);
	if (res) {
		emit('close', res);
	}
	loading.value = false;
}
</script>

<template>
	<UtilDialogCard
		icon="restore"
		:title="'បញ្ជាក់ត្រលប់មកការផលិតវិញ' + item.code"
		@close="emit('close', null)"
	>
		<v-alert
			color="error"
			variant="tonal"
			border
			v-if="item.productionStep == 'BROKEN'"
		>
			<span
				class="text-body-1 d-flex flex-row align-center"
			>បញ្ជាក់មិនអាចត្រលប់មកការផលិតវិញ ចំពោះ<v-chip>{{ item.code }}</v-chip> ដែលបានខូច!</span>
		</v-alert>
		<template #submit>
			<v-btn
				@click="onSubmit"
				:loading
				:disabled="loading || item.productionStep == 'BROKEN'"
				variant="elevated"
				color="primary"
				text="ok"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>