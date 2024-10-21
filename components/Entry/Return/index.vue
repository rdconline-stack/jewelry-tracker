<script
	setup
	lang="ts"
>
interface Props {
	item: any
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const form = ref<boolean>(false);
const loading = ref(false);
const dialog = ref(false);
const submitData = ref<any>({
	photoUrl: null,
	note: null,
	weightUpdate: null,
	weightShellUpdate: null,
	isFinished: null,
	isBroken: false,
})
const weightRules = [
	(value: number) => !!value || 'ត្រូវការបញ្ចូលទម្ងន់!⚠',
	(value: number) => value >= 0 || `ទម្ងន់មិនអាចតូចជាង ០ ⚠`
];
const balanceWeight = computed(() => {
	return submitData.value.weightUpdate - props.item.weightJeweller - (props.item.weightAddedStone || 0);
})
const colorBalance = (weight: number) => {
	if (weight < 0) {
		return 'text-error'
	} else if (weight >= 0) {
		return 'text-indigo'
	}
}
const onWeightUpdateChange = (weightUpdate: number, isWeightShellUpdate: boolean) => {
	if (isWeightShellUpdate) {
		submitData.value.weightShellUpdate = weightUpdate;
	}
}
const onSubmit = async () => {
	loading.value = true;
	submitData.value.entryId = props.item.entryId;
	submitData.value.jewelryId = props.item.jewelryId;
	submitData.value.isFinished = true
	const res = await useEntry().toggleFinishDetail(submitData.value);
	emit('close', res);
	loading.value = false
	if (checkWarning) {
		dialog.value = false
	}
}
const checkWarning = computed(() => {
	const percent = submitData.value.weightUpdate / (props.item.weightJeweller + (props.item.weightAddedStone || 0))
	return percent > 1.1 || percent < 0.9;
})
const keyEnter = (isPhotoRequired: boolean) => {
	if (!form.value || (isPhotoRequired && !submitData.value.photoUrl)) {
		return undefined;
	}
	if (checkWarning.value) {
		dialog.value = true
	} else {
		onSubmit();
	}
}

watchEffect(() => {
	if (props.item?.weightInit) {
		submitData.value.weightShellUpdate = props.item.weightInit;
	}
})
</script >
<template >
	<v-card >
		<v-form
			v-model="form"
		>
			<v-card-title
				class="text-body-2"
			>
				<span >{{ $t('returnJewelryFromJeweller') }}</span >
				<span class="font-weight-bold text-black"> ( {{ item.entryNumber }} )</span >
				<LogicEntryCategory
					:id="item?.entryCategoryId"
					#="{color, icon, title}"
				>
					<v-chip
						label
						class="font-weight-bold"
						:color="color"
						:append-icon="icon"
						:text="title"
					></v-chip >
				</LogicEntryCategory >
			</v-card-title >
			<v-divider />
			<v-card-text class="d-flex flex-row pa-0">
				<div class="pa-2">
					<EntryUtilDetailHistory
						:height="700"
						:jewelry-id="item.jewelryId"
					/>
				</div >
				<div class="flex-fill pa-3 d-flex ga-3 flex-column">
					<div class="d-flex flex-column align-center justify-center my-3">
						<UtilViewUpload
							:width="300"
							:height="250"
							:crop="false"
							@uploaded="args => {
                            submitData.photoUrl = args
                        }"
						/>
						<LogicEntryCategory
							:id="item?.entryCategoryId"
							#="{isPhotoRequired}"
						>
							<b
								v-if="isPhotoRequired"
								class="text-caption font-weight-bold text-deep-orange"
							>{{ $t('photoRequired') }}</b >
						</LogicEntryCategory >
					</div >
					<v-text-field
						:label="$t('giveToJeweller')"
						variant="outlined"
						class="font-weight-bold text-indigo"
						readonly
						reverse
						hide-details
						v-model="item.weightJeweller"
					>
					</v-text-field >
					<div v-if="item.weightAddedStone">
						<v-alert
							density="compact"
							border="end"
							color="indigo"
							variant="tonal"
							icon="mdi-diamond"
						>
							<div class="d-flex justify-space-between">
								<span >{{ $t('weightStoneAdded') }}</span >
								<b >+{{ item.weightAddedStone }}</b >
							</div >
						</v-alert >
					</div >
					<div >
						<v-alert
							density="compact"
							v-if="item.complements.length > 0"
							border="end"
							color="error"
							variant="tonal"
							icon="mdi-alert"
							:text="$t('haveComplements')"
						/>
					</div >
					<LogicEntryCategory
						:id="item?.entryCategoryId"
						#="{isWeightShellUpdate, isPhotoRequired}"
					>
						<v-text-field
							:label="$t('weightReturnFromJeweller')"
							class="font-weight-bold"
							reverse
							variant="outlined"
							type="number"
							hide-spin-buttons
							@focusin="$event.target.select()"
							@keydown.enter="keyEnter(isPhotoRequired)"
							:rules="weightRules"
							v-model="submitData.weightUpdate "
							@update:model-value="onWeightUpdateChange($event, isWeightShellUpdate)"
						>
							<template #prepend>
								<span class="text-caption">{{ $t('balance') }}</span >:
								<v-sheet
									width="70"
									:class="['text-font-weight-bold text-end', colorBalance(balanceWeight)]"
								>{{ formatNumber(balanceWeight) }}
								</v-sheet >
							</template >
							<template #append>
								<v-checkbox
									:label="$t('broken')+'?'"
									hide-details
									density="compact"
									v-model="submitData.isBroken"
								></v-checkbox >
							</template >
						</v-text-field >
						<v-text-field
							:label="$t('netWeight')"
							class="font-weight-bold"
							reverse
							variant="outlined"
							type="number"
							hide-spin-buttons
							@focusin="$event.target.select()"
							:rules="weightRules"
							v-model="submitData.weightShellUpdate "
							:readonly="isWeightShellUpdate"
						>
							<template #prepend>
								<span class="text-caption">{{ $t('balance') }}</span >:
								<v-sheet
									width="70"
									:class="['text-font-weight-bold text-end', colorBalance(balanceWeight)]"
								>{{ (submitData.weightUpdate || 0) - (submitData.weightShellUpdate || 0) }}
								</v-sheet >
							</template >
						</v-text-field >
						<v-textarea
							variant="outlined"
							density="compact"
							:label="$t('remark')"
							rows="3"
							hide-details
							v-model="submitData.note"
						></v-textarea >
					</LogicEntryCategory >
				</div >
			</v-card-text >
			<v-divider ></v-divider >
			<v-card-actions >
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer ></v-spacer >
				<LogicEntryCategory
					:id="item?.entryCategoryId"
					#="{isPhotoRequired}"
				>
					<v-btn
						variant="elevated"
						color="indigo"
						:text="$t('submit')"
						:disabled="!form || (isPhotoRequired && !submitData.photoUrl)"
						:loading="checkWarning ? false : loading"
						@click="checkWarning ? dialog=true : onSubmit()"
					></v-btn >
				</LogicEntryCategory >
			</v-card-actions >
		</v-form >
	</v-card >
	<v-dialog
		width="auto"
		v-model="dialog"
		persistent
	>
		<v-banner
			
			class="my-4"
			color="warning"
			lines="one"
		>
			<v-icon
				size="large"
				icon="$warning"
				color="error"
			/>
			<v-banner-text class="pl-2">
				ទម្ងន់ប្រែប្រួលខ្លាំង!
			</v-banner-text >
			
			<template v-slot:actions>
				<UtilBtnClose
					text="cancel"
					@close="dialog=false"
				/>
				<v-sheet width="20"/>
				<LogicEntryCategory
					:id="item?.entryCategoryId"
					#="{isPhotoRequired}"
				>
					<UtilBtnSubmit
						text="ok"
						:disabled="!form || (isPhotoRequired && !submitData.photoUrl)"
						:loading="loading"
						@click="onSubmit"
					></UtilBtnSubmit >
				</LogicEntryCategory >
			</template >
		</v-banner >
	</v-dialog >
</template >
<style scoped>

</style >