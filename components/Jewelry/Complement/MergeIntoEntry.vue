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


const {data, status, pending} = await useLazyAsyncData('details-complement', async () => {
	const [entry, entryDetail] = await Promise.all([
		useEntry().findById({entryId: prop.item.entryId}),
		useEntry().detail({entryId: prop.item.entryId})
	])
	return {entry, entryDetail}
})

const parentItem = computed(() => {
	if (status.value == 'success') {
		return data.value?.entryDetail.find(dt => dt.jewelryCode === prop.item.parentCode)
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
	submitData.value.jewelryId = parentItem.value.jewelryId
	const res = await useEntry().upsertComplement(submitData.value)
	if (res) {
		emit('close', res)
	}
	loading.value = false
}
</script>

<template>
	<v-card>
		<v-card-title
			class="d-flex flex-row align-center ga-2 text-body-2 font-weight-bold"
		
		>
			<v-icon icon="mdi-plus-network"/>
			<span>{{ $t('mergeJewelryIntoEntry') }}</span>
			<LogicEntryCategory
				:id="item.entryCategoryId"
				#default="{color, title , icon}"
			>
				
				<div>{{ item.entryNumber }}</div>
				<v-chip
					variant="flat"
					label
					:text="title"
					:color
					:append-icon="icon"
				/>
			</LogicEntryCategory>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<div
				v-if="pending"
				class="text-center pa-3"
			>loading data!
			</div>
			<div v-if="!pending && data">
				<v-alert border>
					<template #title>
						<div class="text-body-1">បន្ថែមទម្ងន់ទៅលើបញ្ជី</div>
					</template>
					<template #append>
						<v-sheet
							rounded
							width="200"
							class="d-flex flex-column pa-2 ga-1 text-body-2"
						>
							<div class="d-flex flex-row justify-space-between">
								<div>ទម្ងន់បញ្ជី៖</div>
								<div class=" text-indigo">
									<span
										class="mr-1"
										v-tooltip="'ទម្ងន់គ្រឿងក្នុងកញ្ចប់'"
									>({{ parentItem.weightInit || null }})</span>
									<b>{{ data.entry.weightInit }}</b>
								</div>
							</div>
							<div class="text-end">+</div>
							<div class="d-flex flex-row justify-space-between">
								<div>ទម្ងន់គ្រឿងខ្វះ៖</div>
								<div class="font-weight-bold text-purple">{{ prop.item.initWeight }}</div>
							</div>
							<v-divider
								thickness="2"
								color="purple"
								class="my-2 border-dashed"
							/>
							<div class="text-end text-purple font-weight-bold">{{
									data.entry.weightInit + prop.item.initWeight
								}}
							</div>
						</v-sheet>
					</template>
				</v-alert>
				<div class="d-flex flex-row py-2 ga-2">
					<UtilViewUpload
						:width="120"
						:height="120"
						:crop="true"
						@uploaded="photoUrl => {submitData.photoUrls = photoUrl}"
					/>
					<v-textarea
						:label="$t('note')"
						rows="4"
						hide-details
						v-model="submitData.description"
					/>
				</div>
			</div>
		
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<v-btn
				text="close"
				@click="emit('close', null)"
			/>
			<v-spacer></v-spacer>
			<v-btn
				variant="flat"
				color="indigo"
				:loading
				:disabled="loading"
				:text="$t('merge')"
				append-icon="mdi-plus-network"
				@click="submitMerge"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>