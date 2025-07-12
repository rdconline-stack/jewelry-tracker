<script
	setup
	lang="ts"
>
interface Props {
	item: any
}

const props = defineProps<Props>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>();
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
	(value: any) => !!(value != undefined && value != null && value !== '') || $t('needToFill'),
	(value: number) => value >= 1 || `ទម្ងន់មិនអាចតូចជាង 1 ⚠`,
];
const balanceWeight = computed(() => {
	return submitData.value.weightUpdate
		- props.item.weightJeweller
		- (props.item.weightAddedStone || 0)
		- (props.item.weightSpare);
});
const balanceWeightShell = computed(() => submitData.value.weightShellUpdate - submitData.value.weightUpdate)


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
	const percent = submitData.value.weightUpdate / (props.item.weightJeweller + (props.item.weightAddedStone || 0) + props.item.weightSpare)
	return percent > 1.1 || percent < 0.9;
});
const changes = computed(() => {
	return (submitData.value.weightUpdate - props.item.weightJeweller - (props.item.weightAddedStone || 0) - props.item.weightSpare);
});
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

function showWarning() {
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
	}, 4200);
	dialog.value = true;
}

const refInput = ref()

const updateBroken = (event: boolean) => {
	if (event) {
		submitData.value.weightUpdate = 0
		submitData.value.weightShellUpdate = 0
	} else {
		setTimeout(() => {
			refInput.value.focus()
		}, 500);
		// refInput.value.focus()
		submitData.value.weightShellUpdate = props.item.weightInit;
	}
}

watchEffect(() => {
	if (props.item?.weightInit) {
		submitData.value.weightShellUpdate = props.item.weightInit;
	}
})
onMounted(() => {
	setTimeout(() => {
		refInput.value.focus()
	}, 500);
})
</script>
<template>
	<LogicEntryCategory
		:id="item?.entryCategoryId"
		#="{color, icon, title, isPhotoRequired, isWeightShellUpdate, entry}"
	>
		<v-form
			v-model="form"
		>
			<UtilDialogCard
				@close="emit('close', null)"
				:title="`${$t('returnJewelryFromJeweller')} (${item.entryNumber})`"
				icon="arrow-bottom-left"
			>
				<template #header>
					<v-chip
						label
						class="font-weight-bold"
						:color="color"
						:append-icon="icon"
						:text="title"
					></v-chip>
				</template>
				<v-card-text class="d-flex flex-row pa-0">
					<div class="pa-1">
						<EntryUtilDetailHistory
							:height="700"
							:jewelry-id="item.jewelryId"
						/>
					</div>
					<div class="flex-fill pa-3 d-flex ga-3 flex-column">
						<div>
							<UtilJewelryInformation
								:item
								:width="365"
								:show-material="true"
								:dialog-image="true"
								:hide-weight="true"
								show-weight-type="update"
							/>
						</div>
						<div class="d-flex flex-row align-center justify-space-between">
							<div>{{ $t('giveToJeweller') }}</div>
							<div>
								<v-text-field
									prepend-inner-icon="mdi-arrow-top-right-thick"
									active
									width="180"
									class="font-weight-bold"
									readonly
									reverse
									hide-details
									variant="solo-filled"
									density="comfortable"
									:model-value="formatNum(item.weightJeweller)"
								>
								</v-text-field>
							</div>
						</div>
						<div class="d-flex flex-row justify-space-between align-center">
							<div class="d-flex flex-column align-start">
								<pre>រូបភាពទម្ងន់លើជញ្ជីង៖</pre>
							
							</div>
							
							<div class="d-flex flex-column justify-center">
								<v-badge
									offset-x="150"
									color="error"
									:model-value="isPhotoRequired && !submitData.photoUrl"
								>
									<template #badge>
										<div class="d-flex ga-1">
											<v-icon
												icon="mdi-alert-octagon-outline"
											/>
											<span>{{ $t('photoRequired') }}</span>
										</div>
									</template>
									<UtilViewUpload
										:width="220"
										:height="180"
										:crop="false"
										@uploaded="args => {
                                         submitData.photoUrl = args
                                    }"
									/>
								</v-badge>
							</div>
						
						</div>
						<div class="d-flex flex-row  align-center justify-space-between">
							<pre>ស្ថានភាពគ្រឿង៖</pre>
							<v-btn-toggle
								mandatory
								divided
								border
								v-model="submitData.isBroken"
								@update:model-value="updateBroken"
							>
								<v-btn
									color="success"
									:value="false"
								>{{ $t('usable') }}
								</v-btn>
								
								<v-btn
									v-if="entry.isRecyclable"
									color="error"
									append-icon="mdi-image-broken-variant"
									:value="true"
								>{{ $t('broken') }}
								</v-btn>
							</v-btn-toggle>
						</div>
						<div>
							<v-alert
								v-if="item.weightAddedStone"
								density="compact"
								border="end"
								color="success"
								variant="tonal"
								icon="mdi-diamond"
							>
								<template #text>
									<b>{{ $t('weightStoneAdded') }}</b>
								</template>
								<template #append>
									<v-chip
										size="small"
										variant="elevated"
										class="text-white"
									> + {{ formatNum(item.weightAddedStone, 'standard', 2) }}
									</v-chip>
								</template>
							</v-alert>
							<v-alert
								v-if="item.complements.length > 0"
								density="compact"
								border="end"
								color="error"
								variant="tonal"
								icon="mdi-alert"
							>
								<template #text>
									<b>{{ $t('haveComplements') }}</b>
								</template>
							</v-alert>
							<v-alert
								v-if="item.weightSpare > 0 "
								density="compact"
								border="end"
								color="success"
								variant="tonal"
								icon="mdi-bell-plus"
							>
								<template #text>
									<b>{{ $t('hasWeightSpare') }}</b>
								</template>
								<template #append>
									<v-chip
										size="small"
										variant="elevated"
										class="text-white"
									> + {{ formatNum(item.weightSpare) }}
									</v-chip>
								</template>
							</v-alert>
						</div>
						<div class="d-flex flex-row justify-space-between ">
							<div class="font-weight-bold pt-3">
								{{ $t('weightReturnFromJeweller') }}៖
							</div>
							<div class="d-flex flex-column">
								<v-sheet
									width="100"
									:class="['text-font-weight-bold text-end d-flex flex-row ga-1 align-center justify-end pt-3 pr-1', colorBalance(balanceWeight)]"
								>
									<span v-if="balanceWeight > 0">(លើស)</span>
									<span v-if="balanceWeight < 0">(បាត់)</span>
									<v-chip
										size="small"
										class="font-weight-bold"
									> {{ formatNum(Math.abs(balanceWeight)) }}
									</v-chip>
								</v-sheet>
							</div>
							<div>
								<v-text-field
									v-if="!submitData.isBroken"
									width="160"
									class="font-weight-bold"
									reverse
									type="number"
									hide-spin-buttons
									@focusin="$event.target.select()"
									@keydown.enter="keyEnter(isPhotoRequired)"
									ref="refInput"
									:rules="weightRules"
									v-model="submitData.weightUpdate"
									@update:model-value="onWeightUpdateChange($event, isWeightShellUpdate)"
								/>
								<v-text-field
									readonly
									v-if="submitData.isBroken"
									width="160"
									class="font-weight-bold"
									reverse
									type="number"
									hide-spin-buttons
									:model-value="submitData.weightUpdate"
								/>
							</div>
						</div>
						<div
							class="d-flex flex-row justify-space-between "
							v-if="!isWeightShellUpdate"
						>
							<div class="font-weight-bold pt-3">
								{{ $t('netWeight') }}៖
							</div>
							<div class="d-flex flex-column">
								<v-sheet
									v-if="balanceWeightShell"
									width="100"
									:class="['text-font-weight-bold text-end d-flex flex-row ga-1 align-center justify-end pt-3 pr-1', colorBalance(balanceWeightShell)]"
								>
									<span v-if="balanceWeightShell > 0">(លើស)</span>
									<span v-if="balanceWeightShell < 0">(បាត់)</span>
									<v-chip
										size="small"
										class="font-weight-bold"
									>{{ formatNumber(Math.abs(balanceWeightShell)) }}
									</v-chip>
								</v-sheet>
							</div>
							<div>
								<v-text-field
									v-if="!submitData.isBroken"
									width="160"
									class="font-weight-bold"
									reverse
									type="number"
									hide-spin-buttons
									@focusin="$event.target.select()"
									:rules="weightRules"
									v-model="submitData.weightShellUpdate"
								/>
								<v-text-field
									readonly
									v-if="submitData.isBroken"
									width="160"
									class="font-weight-bold"
									reverse
									type="number"
									hide-spin-buttons
									:model-value="submitData.weightShellUpdate"
								/>
							</div>
						</div>
						<div>
							<v-textarea
								:label="$t('remark')"
								rows="2"
								hide-details
								v-model="submitData.note"
							></v-textarea>
						</div>
					</div>
				</v-card-text>
				<template #submit>
					<v-btn
						variant="elevated"
						color="indigo"
						:text="$t('submit')"
						:disabled="!form || (isPhotoRequired && !submitData.photoUrl) || loading"
						:loading="checkWarning ? false : loading"
						@click="checkWarning ? showWarning() : onSubmit()"
					/>
				</template>
			</UtilDialogCard>
		</v-form>
	</LogicEntryCategory>
	<v-dialog
		width="auto"
		v-model="dialog"
		persistent
	
	>
		<UtilDialogCard
			icon="alert"
			@close="dialog=false"
			title="ទម្ងន់ប្រែប្រួលខ្លាំង"
		>
			<div class="d-flex flex-row align-center pa-2 ga-1">
				<pre>{{ $t('weight') + $t('init') }}៖</pre>
				<v-chip
					color="primary "
					class="font-weight-bold"
				>{{
						formatNum(props.item.weightJeweller + (props.item.weightAddedStone || 0) + props.item.weightSpare)
					}}
				</v-chip>
			</div>
			
			<v-alert
				min-width="330"
				border="start"
				color="error"
				variant="tonal"
			>
				<div class="">
					<span>បញ្ជាក់៖ ទម្ងន់ទទួលមកវិញចុងក្រោយ <v-chip>{{
							formatNum(submitData.weightUpdate)
						}}</v-chip></span>
				</div>
				<div>លម្អៀង៖
					<v-chip variant="flat"><span v-if="changes < 0">(បាត់)</span> <span v-if="changes > 0">(លើស)</span>
						: {{ formatNum(Math.abs(changes)) }}
					</v-chip>
				</div>
			</v-alert>
			<template #submit>
				<div class="blinking">{{ $t('pleaseVerify') }}</div>
				<v-btn
					variant="elevated"
					color="indigo"
					:text="$t('submit')"
					:disabled="loading"
					:loading="loading"
					@click="onSubmit"
				></v-btn>
			</template>
		</UtilDialogCard>
	</v-dialog>
</template>
<style scoped>
.blinking {
	animation: color-blink 1s infinite;
	font-weight: bold; /* Optional: Makes text stand out more */
}

@keyframes color-blink {
	0%, 100% {
		color: red;
	}
	50% {
		color: blue;
	}
}
</style>