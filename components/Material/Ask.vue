<script
	setup
	lang="ts"
>
const prop = defineProps<{
	account: any
}>();
const emit = defineEmits<{
	(e: 'close', item?: any): void;
}>()
const loading = ref(false)
const onRemoveHolder = async () => {
	loading.value = true
	const res = await useMaterial().upsertHolder({
		...prop.account,
		userId: prop.account.userId,
		isActive: false
	});
	if (res) {
		emit('close', res)
	}
	loading.value = false
}
</script>

<template>
	<UtilDialogCard
		class-header="text-error"
		icon="close-circle-outline"
		title="ដកកាន់ស្តុក"
		@close="emit('close')"
	>
		<div class="pa-2 d-flex align-center ga-3 mx-6">
			<div>{{ account }}</div>
			<span>ដកកាន់ស្តុកសម្រាប់លោហះធាតុ</span>
			<v-chip
				size="large"
				color="primary"
			>
				<v-avatar :image="useImageUrl(account.avatarUrl,200, 200)"/>
				<b class="pl-2 py-2">{{ account.fullName }}</b>
			</v-chip>
			?
		</div>
		<template #submit>
			<v-btn
				@click="onRemoveHolder"
				text="confirm"
				color="error"
				variant="tonal"
				:loading
				:disabled="loading"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>