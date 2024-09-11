<script
	setup
	lang="ts"
>
const prop = defineProps<{
	icon: string
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', isDeleted: boolean): void
}>();
const loading = ref(false);
const onDelete = async () => {
	loading.value = true;
	const res = await useEntry().delete({
		id: prop.item.id,
		isDeleted: true
	});
	if (res) {
		emit('close', true)
	}
	loading.value = false;
}
</script>

<template>
	<v-card
		min-width="350"
	>
		<v-card-title class="text-error d-flex align-center ga-2 text-body-2">
			<v-icon :icon/>
			<span>លុបបញ្ជី: <b>{{ item.entryNumber }}</b>?</span>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-1">
			<v-alert
				density="compact"
				icon="mdi-alert"
				variant="tonal"
				border="start"
				color="warning"
			>
				<template #text>
					<span class="text-body-2"><b>បញ្ជាក់៖</b> គ្រឿងទាំងអស់ នឹងត្រូវលុបចេញពីបញ្ជី !</span>
				</template>
			</v-alert>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', false)"/>
			<v-spacer/>
			<UtilBtnSubmit
				@submit="onDelete"
				:loading
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>