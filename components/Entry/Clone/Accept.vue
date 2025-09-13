<script
	setup
	lang="ts"
>
const props = defineProps<{
	item: any,
	categoryId: number;
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>()
const title = ref($t('accept') + $t('jw') + props.item.jewelryCode);
const icon = ref('arrow-down-right');
const payload = ref<any>({
	photoUrl: null,
	note: null,
	weightUpdate: null,
	weightShellUpdate: null,
	isFinished: null,
	isBroken: false,
});
const form = ref();

const weightAcceptRules = ref([
	v => !!v || $t('needInput'),
	v => v >= 1 || $t('needBiggerThan') + '0',
]);

const weightStones = computed(() => sumKeys(Array.from(props.item.stones ?? []), ['weight']))
const balance = computed(() => {
	if (!props.item) return;
	return (props.item.weightInit + weightStones.value) - payload.value.weightUpdate;
})
const updateIsBroken = () => {
	if (payload.value.isBroken) {
		payload.value.weightUpdate = 0
		payload.value.weightShellUpdate = 0;
	} else {
		payload.value.weightUpdate = null
		payload.value.weightShellUpdate = null;
	}
}
const submit = async () => {
	const {valid} = await form.value.validate()
	if (valid) jsonLog(payload.value);
}
</script>

<template>
	<LogicEntryCategory
		:id="categoryId"
		#default="{title:titleEntry,icon: iconEntry, color, entry: entryObj , isPhotoRequired}"
	>
		<v-form ref="form">
			<UtilDialogCard
				:icon
				:title
				@close="emit('close')"
			>
				<template #header>
					<v-chip
						label
						variant="flat"
						:text="titleEntry"
						:color
						:append-icon="iconEntry"
					></v-chip>
				</template>
				<div class="d-flex flex-row ga-1 pa-1">
					<div>
						<JewelryRecord :jewelry-id="item.jewelryId"/>
					</div>
					<v-sheet
						min-width="400"
						max-width="400"
						elevation="2"
						rounded
						class="d-flex flex-column pa-2 ga-2 text-body-2"
					>
						<div>
							<UtilJewelryInformation
								width="auto"
								:item
								:hide-weight="true"
								:show-category="true"
							/>
						</div>
						<div class="d-flex flex-row align-center justify-space-between pa-1">
							<div>{{ $t('imgScale') }}</div>
							<div class="d-flex flex-column justify-center">
								<v-badge
									offset-x="150"
									color="error"
									:model-value="isPhotoRequired && !payload.photoUrl"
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
										:width="200"
										:height="180"
										:crop="false"
										@uploaded="args => {
                                                payload.photoUrl = args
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
								v-model="payload.isBroken"
								@update:model-value="updateIsBroken"
							>
								<v-btn
									color="success"
									:value="false"
								>{{ $t('usable') }}
								</v-btn>

								<v-btn
									v-if="entryObj.isRecyclable"
									color="error"
									append-icon="mdi-image-broken-variant"
									:value="true"
								>{{ $t('broken') }}
								</v-btn>
							</v-btn-toggle>
						</div>
						<div>
							<v-text-field
								reverse
								type="number"
								readonly
								hide-details
								variant="solo-filled"
								color="primary"
								prepend-inner-icon="mdi-arrow-right-thick"
								class="font-weight-bold text-primary"
								:model-value="formatNum(item.weightInit)"
							>
								<template #prepend>
									<v-sheet

										min-width="200"
										class="text-body-2 font-weight-bold d-flex flex-row justify-space-between align-center"
									>{{ $t('weightInit') }}
										<v-chip
											v-if="weightStones > 0"
											v-tooltip:top="'ទម្ងន់ត្បូងដាំ'"
											size="small"
											prepend-icon="mdi-diamond"
										>
											: {{ formatNum(weightStones, 'standard', 2, true) }}
										</v-chip>
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								autofocus
								reverse
								type="number"
								:readonly="payload.isBroken"
								:rules="weightAcceptRules"
								v-model="payload.weightUpdate"
								@keydown.enter.prevent="submit"
							>
								<template #prepend>
									<v-sheet
										min-width="200"
										class="text-body-2 font-weight-bold d-flex flex-row justify-space-between align-center"
									>{{ $t('accept') + $t('weight') }}៖
										<v-chip
											label
											size="small"
											variant="flat"
											:color="balance < 0 ? 'success' : balance > 0 ?'accent': ''"
											:append-icon="balance < 0 ? 'mdi-arrow-up-thick' : balance > 0 ?'mdi-arrow-down-thick': ''"
										>{{ formattedWeight(balance, true) }}
										</v-chip>
									</v-sheet>
								</template>
							</v-text-field>
						</div>
					</v-sheet>
				</div>
				<template #submit>
					<HelpJsonObj :obj="item"/>
					<v-btn
						variant="flat"
						color="success"
						append-icon="mdi-arrow-bottom-left-thick"
						@click="submit"
					>{{ $t('accept') }}
					</v-btn>
				</template>
			</UtilDialogCard>
		</v-form>
	</LogicEntryCategory>
</template>

<style scoped>

</style>