<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();
const loading = ref(false)


const {data, status} = useLazyAsyncData('entry-detail', () => useEntry().detail({
	entryId: prop.item.entryId,
}))

const parentItem = computed(() => {
	if (status.value == 'success') {
		return data.value?.find(dt => dt.jewelryCode === prop.item.parentCode)
	}
	return undefined
});
const submitData = ref({
	entryId: prop.item.entryId,
	jewelryId: null,
	childJewelryCode: prop.item.code,
	photoUrls: null,
	description: null,
})
const submitMerge = async () => {
	loading.value = true;
	if (parentItem.value) {
		submitData.value.jewelryId = parentItem.value.jewelryId;
		const res = await useEntry().upsertComplement(submitData.value)
		if (res) {
			emit('close', res)
		}
	}
	loading.value = false
}
</script>

<template>
	<UtilDialogCard
		:title="$t('mergeJWToEntry') + item.code"
		icon="view-grid-plus-outline"
		@close="emit('close', null)"
	>
		<div class="d-flex flex-row">
			<v-sheet
				height="600"
				class="overflow-y-auto"
			>
				<PrintEntry
					:item="{
						id: item.entryId
					}"
					:print-only="false"
					:child="item"
				/>
			</v-sheet>
			<div class="d-flex flex-column align-center pa-2 ga-2">
				<UtilViewUpload
					:width="200"
					:height="150"
					:crop="true"
					@uploaded="photoUrl => {submitData.photoUrls = photoUrl}"
				/>
				<div>
					<v-textarea
						:label="$t('note')"
						rows="2"
						width="250"
						hide-details
						v-model="submitData.description"
					/>
				</div>
			</div>
		</div>
		<template #submit>
			<LogicEntryCategory
				:id="item.entryCategoryId"
				#="{entry}"
			>
				<v-alert
					border="start"
					density="compact"
					min-width="250"
					max-width="300"
					color="error"
					variant="tonal"
					
					v-if="!entry.isRecyclable"
				>
					<template #prepend>
						<v-icon
							icon="$warning"
						/>
					</template>
					<template #append>
						<span class="text-body-2">{{ $t('canMergeOnlyKindRecycleEntry') }}</span>
					</template>
				</v-alert>
				<v-btn
					variant="flat"
					color="primary"
					:loading
					:disabled="loading || !entry.isRecyclable"
					:text="$t('merge')"
					append-icon="mdi-plus-network"
					@click="submitMerge"
				/>
			</LogicEntryCategory>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>