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
const submitData = ref({
	jewelryId: prop.item.id,
	stoneUrl: null,
	assemblyUrl: null,
	note: null,
})
const onUploadedAssembly = (event: any) => {
	submitData.value.assemblyUrl = event;
}
const onUploadedStone = (event: any) => {
	submitData.value.stoneUrl = event;
};
const loading = ref(false)
const onSubmit = async () => {
	loading.value = true
	if (!submitData.value.assemblyUrl) {
		submitData.value.assemblyUrl = prop.item.assemblyUrl
	}
	if (!submitData.value.stoneUrl) {
		submitData.value.stoneUrl = prop.item.stoneUrl
	}
	const res = await useJewelry().updateAssemblyData(submitData.value)
	if (res) {
		emit('close', res)
	}
	loading.value = false
}

</script>

<template>
	<UtilDialogCard
		icon="pencil-box"
		:title="$t('updateInformationJewelry')"
		@close="emit('close', null)"
	>
		<v-sheet
			border
			rounded
			class="d-flex flex-column pa-3 ga-2"
		>
			<UtilJewelryInformation
				:item
				:width="365"
				:show-material="true"
				:dialog-image="true"
				:hide-weight="true"
				show-weight-type="update"
			/>
			<div class="d-flex flex-row justify-space-between text-body-2 align-center">
				<div>រូបភាពក្រដាសប្រទាក់៖</div>
				<div>
					<UtilViewUpload
						:init-view="item.assemblyUrl ? useImageUrl(item.assemblyUrl, 0, 0): null"
						:crop="false"
						@uploaded="onUploadedAssembly"
					/>
				</div>
			</div>
			<div class="d-flex flex-row justify-space-between text-body-2 align-center">
				<div>រូបភាពក្រដាសខ្នាតលី៖</div>
				<div>
					<UtilViewUpload
						:init-view="item.stoneUrl ? useImageUrl(item.stoneUrl, 0, 0): null"
						:crop="false"
						@uploaded="onUploadedStone"
					/>
				</div>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				:disabled="!submitData.assemblyUrl && !submitData.stoneUrl"
				:loading
				variant="flat"
				text="submit"
				@click="onSubmit"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>