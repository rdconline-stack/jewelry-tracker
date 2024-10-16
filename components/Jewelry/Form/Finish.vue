<script
	setup
	lang="ts"
>
const props = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const submit = ref({
	jewelryCode: null,
	updatedPhotoUrl: null,
	photoUrls: null,
	updatedWeight: null,
	isFinished: true,
	isShellWeightUpdate: true,
	note: null,
});
const photos = ref([]);
const onRemovePhoto = (event: string) => {
	photos.value.splice(photos.value.indexOf(event), 1)
}
const loading = ref(false);
const onSubmit = async () => {
	// photos.map((ph: any) => ph).join(';'),
	loading.value = true;
	const body = {
		...submit.value,
		photoUrls: photos.value.join(';')
	}
	const res = await useJewelry().setProductionStatus(body);
	if (res) {
		emit('close', true);
	}
	loading.value = false;
}
const weightDiff = computed(() => {
	return parseInt(submit.value.updatedWeight) - parseInt(props.item.updatedWeight);
})
onMounted(() => {
	submit.value.jewelryCode = props.item.code;
	submit.value.updatedWeight = props.item.updatedWeight;
	submit.value.isFinished = (props.item.productionStep != 'FINISHED');
})
</script >

<template >
	<v-card max-width="1000">
		<v-card-title class="text-h6">{{ item.code }}</v-card-title >
		<v-divider />
		<v-card-text class="pa-2 d-flex">
			<EntryUtilDetailHistory
				:jewelry-id="item.id"
				:height="600"
				:show-entry="true"
				#default="{progress}"
			>
				<dev-only >
					<v-timeline
						density="comfortable"
						
						align="start"
						side="end"
					>
						<v-timeline-item
							class="text-body-2"
							v-for="detail in progress"
						>
							<template #opposite>
								<UtilPhotos
									:width="120"
									v-if="detail.photos"
									:src="detail.photos"
								/>
							</template >
							<div class="d-flex flex-row">
								<v-sheet
									width="110"
									class="me-4"
								>
									<UtilDateView
										v-if="detail.createdAt"
										:date="detail.createdAt"
										format="DD/MM/YYYY hh:mm A"
									/>
									<UtilDateView
										v-if="detail.updatedAt"
										:date="detail.updatedAt"
										format="DD/MM/YYYY hh:mm A"
									/>
								</v-sheet >
								<v-sheet
									min-width="100"
									class="d-flex flex-column ga-1"
								>
									<strong >{{ detail.description }}</strong >
									<UtilUserCreatedByProfile
										v-if="detail.createdByProfile"
										:item="detail"
									/>
									<UtilUserCreatedByProfile
										v-if="detail.updatedByProfile"
										:item="detail"
									/>
								</v-sheet >
							</div >
						</v-timeline-item >
					</v-timeline >
				</dev-only >
			</EntryUtilDetailHistory >
			<v-sheet width="400">
				<v-sheet class="d-flex justify-space-between align-end">
					<v-sheet width="180">
						<v-text-field
							:label="$t('weightUpdate')"
							v-model="submit.updatedWeight"
						>
							<template #append>
								({{ weightDiff }})
							</template >
						</v-text-field >
						<!--						<v-text-field-->
						<!--							:label="$t('weightShell')"-->
						<!--							v-model="submit.updatedWeight"-->
						<!--						></v-text-field >-->
					</v-sheet >
					<UtilViewUpload
						:title="$t('avatar')"
						:init-view="useImageUrl(item.avatarUrl)"
						:crop="true"
						@uploaded="submit.updatedPhotoUrl = $event"
					/>
				</v-sheet >
				<v-textarea
					rows="2"
					:label="$t('note')"
					v-model="submit.note"
				></v-textarea >
				<UtilUploadMulti
					:no-select="true"
					@update:uploaded="photos.push($event)"
					@update:remove="onRemovePhoto"
				/>
			</v-sheet >
		</v-card-text >
		<v-divider />
		<v-card-actions >
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer />
			<v-checkbox
				v-model="submit.isFinished"
				:label="$t('finish')"
				hide-details
			/>
			<UtilBtnSubmit
				:loading
				:disabled="!submit.updatedWeight || Math.abs(weightDiff) > 5"
				@submit="onSubmit"
			/>
		</v-card-actions >
	</v-card >
</template >

<style scoped>

</style >