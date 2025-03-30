<script
	setup
	lang="ts"
>

const props = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res: boolean): void
}>();
const submit = ref<any>({
	jewelryCode: null,
	updatedPhotoUrl: null,
	photoUrls: null,
	updatedWeight: null,
	isFinished: true,
	isShellWeightUpdate: true,
	note: null,
});
const photos = ref<string[]>([]);
const loading = ref(false);
const onRemovePhoto = (event: string) => {
	photos.value.splice(photos.value.indexOf(event), 1)
}
const onSubmit = async () => {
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
	const compareNumber = parseInt(submit.value.updatedWeight) - parseInt(props.item.updatedWeight)
	let text: string = '';
	let color: string = '';
	let validate: boolean = false;
	if (compareNumber > 0) {
		text = 'លើសទម្ងន់';
		color = 'green';
	} else if (compareNumber < 0) {
		text = 'បាត់ទម្ងន់';
		color = 'red';
	}
	if (compareNumber > 5 || compareNumber < -5) {
		validate = true
	}
	return {weight: compareNumber, text, color, validate};
})
onMounted(() => {
	submit.value.jewelryCode = props.item.code;
	submit.value.updatedWeight = props.item.updatedWeight;
	submit.value.isFinished = (props.item.productionStep != 'FINISHED');
})
</script>

<template>
	<UtilDialogCard
		@close="emit('close', false)"
		:title="`បញ្ចប់គ្រឿង ${item.code}`"
		icon="checkbox-marked-circle-auto-outline"
	>
		<v-divider/>
		<v-card-text class="pa-2 d-flex ga-3">
			<EntryUtilDetailHistory
				:jewelry-id="item.id"
				:height="735"
				:show-entry="true"
				#default="{progress}"
			>
				<dev-only>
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
							</template>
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
								</v-sheet>
								<v-sheet
									min-width="100"
									class="d-flex flex-column ga-1"
								>
									<strong>{{ detail.description }}</strong>
									<UtilUserCreatedByProfile
										v-if="detail.createdByProfile"
										:item="detail"
									/>
									<UtilUserCreatedByProfile
										v-if="detail.updatedByProfile"
										:item="detail"
									/>
								</v-sheet>
							</div>
						</v-timeline-item>
					</v-timeline>
				</dev-only>
			</EntryUtilDetailHistory>
			<v-sheet
				width="365"
				class="d-flex flex-column justify-start ga-1"
			>
				<UtilJewelryInformation
					:item
					:width="365"
					:show-material="true"
					:dialog-image="true"
					:hide-weight="false"
					show-weight-type="update"
				/>
				<v-divider></v-divider>
				<v-sheet class="d-flex justify-space-between align-center">
					<pre class="font-weight-bold my-1">រូបភាពគ្រឿងពីមុខ៖</pre>
					<UtilViewUpload
						:title="$t('avatar')"
						:init-view="useImageUrl(item.avatarUrl,300, 300)"
						:crop="true"
						@uploaded="submit.updatedPhotoUrl = $event"
					/>
				</v-sheet>
				<v-divider></v-divider>
				<div class="d-flex flex-row justify-space-between align-center py-2">
					<v-sheet width="120">
						<v-text-field
							class="font-weight-bold"
							type="number"
							hide-details
							:label="$t('weightMustFinish')"
							v-model="submit.updatedWeight"
						/>
					</v-sheet>
					<div
						class="d-flex flex-row align-center ga-3"
						v-if="weightDiff.weight"
					>
						<template v-if="!weightDiff.validate">
							<v-chip
								size="small"
								:color="weightDiff.color"
								v-if="weightDiff.weight != 0"
							>{{ weightDiff.text }}
							</v-chip>
							<v-sheet
								class="font-weight-bold text-body-1"
								width="30"
							>{{ formatNum(Math.abs(weightDiff.weight)) }}
							</v-sheet>
						</template>
						<template v-else>
							<v-chip
								prepend-icon="mdi-sync-alert"
								size="small"
								color="error"
							>ទម្ងន់ប្រែប្រួលខ្លាំងត្រូវពិនិត្យបញ្ជីសារថ្មី
							</v-chip>
						</template>
					</div>
					<!--						<v-text-field-->
					<!--							:label="$t('weightShell')"-->
					<!--							v-model="submit.updatedWeight"-->
					<!--						></v-text-field >-->
				</div>
				<v-textarea
					hide-details
					rows="2"
					:label="$t('note')"
					v-model="submit.note"
				></v-textarea>
				<pre class="font-weight-bold my-1">រូបភាពជញ្ជីង ឫផ្សេងៗ</pre>
				<UtilUploadMulti
					:height="252"
					:no-select="true"
					@update:uploaded="photos.push($event)"
					@update:remove="onRemovePhoto"
				/>
			</v-sheet>
		</v-card-text>
		<v-divider/>
		<template #submit>
			<v-checkbox
				density="compact"
				v-model="submit.isFinished"
				:label="$t('finish')"
				hide-details
			/>
			<UtilBtnSubmit
				:loading
				:disabled="!submit.updatedWeight || weightDiff.validate || photos.length == 0"
				@submit="onSubmit"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>