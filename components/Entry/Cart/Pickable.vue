<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any,
}>()

const emit = defineEmits<{
	(e: 'close', res: any | null): void,
	(e: 'select', item: any): void,
}>()
const form = ref()
const weightInit = computed(() => prop.item.updatedWeight || prop.item.initWeight);
const weightJeweller = ref(weightInit.value)
const weightSpare = computed(() => weightInit.value - weightJeweller.value);
const submitData = ref({
	jewelryId: prop.item.id,
	weightInit: weightInit.value,
	weightJeweller: weightJeweller.value,
	weightSpare: weightSpare.value,
	photoUrl: null,
	note: null,
})
const inputWeightJeweller = ref<any>(null);

const uploadImage = (event: any) => {
	submitData.value.photoUrl = event;
}
setTimeout(() => {
	if (inputWeightJeweller.value) {
		inputWeightJeweller.value.focus();
	}
}, 100);

const onSelect = (): void => {
	submitData.value.weightInit = weightInit.value;
	submitData.value.weightSpare = weightSpare.value;
	submitData.value.weightJeweller = weightJeweller.value;
	emit('select', {...submitData.value, ...prop.item});
}
</script>

<template>
	<UtilDialogCard
		icon="cart-plus"
		:title="$t('pickableJwToEntry')"
		@close="emit('close', null)"
	>
		<v-form v-model="form">
			<div class="d-flex flex-row ga-1 text-body-2">
				<v-sheet
					min-width="550"
					class="flex-grow-1"
				>
					<EntryUtilDetailHistory
						:jewelry-id="prop.item.id"
						:height="700"
					/>
				</v-sheet>
				<v-sheet
					rounded
					border
					class="pa-1"
					min-width="400"
				>
					<div class="pa-2 pb-0">
						<UtilJewelryInformation
							:width="400"
							:item
						/>
					</div>
					<div class="d-flex flex-row ga-1 pa-3 justify-space-between align-center">
						<pre>{{ $t('photoWeightScale') }}</pre>
						<UtilViewUpload
							:crop="false"
							@uploaded="uploadImage"
						/>
					</div>
					<div>
						<v-alert
							density="compact"
							icon="mdi-alert"
							border="start"
							variant="tonal"
							color="warning"
						>
							<template #default>
								<LogicJewelryStage
									:value="item.manufacturingStage"
									#="{stageMap}"
								>
									<div class="d-flex flex-row ga-1 align-center">
										<b>Note:{{ $t('latestStage') }}</b>
										<v-chip
											size="small"
											variant="elevated"
											:append-icon="stageMap.icon"
										>{{ $t(stageMap.title) }}
										</v-chip>
									</div>
								</LogicJewelryStage>
							</template>
						</v-alert>
					</div>
					<v-row
						dense
						no-gutters
						class="ga-2 mt-4"
					>
						<v-col>
							<v-text-field
								readonly
								prepend-inner-icon="mdi-update"
								reverse
								:label="$t('weightInit')"
								:model-value="formatNum(weightInit)"
							></v-text-field>
						</v-col>
						<v-col>
							<v-text-field
								reverse
								prepend-inner-icon="mdi-pin-outline"
								class="text-error font-weight-bold"
								:label="$t('weightSpare')"
								:model-value="formatNum(weightSpare)"
								readonly
							></v-text-field>
						</v-col>
					</v-row>
					<div class="d-flex justify-space-between pb-2">
						<pre class="pa-4 font-weight-bold">{{ $t('weightJeweller') }}:</pre>
						<div>
							<v-text-field
								hide-spin-buttons
								ref="inputWeightJeweller"
								type="number"
								width="200"
								reverse
								v-model="weightJeweller"
								prepend-inner-icon="mdi-login"
								@keydown.enter="form ? onSelect() : undefined"
								:rules="[
									(v: number) =>  !!v || $t('needToFill'),
									(v: number) =>  v > 0 || $t('cannotSmallerThan') + '0',
									(v: number) =>  v <= weightInit || $t('cannotBiggerThan') + ' ' + formatNum(weightInit),
								]"
								@focusin="$event.target.select()"
							></v-text-field>
						</div>
					</div>
					<div>
						<v-textarea
							rows="3"
							:label="$t('note')"
							v-model="submitData.note"
						/>
					</div>
				</v-sheet>
			</div>
		</v-form>
		<template #submit>
			<v-btn
				@click="onSelect"
				variant="elevated"
				color="primary"
				:disabled="!form"
				:text="$t('addToEntry')"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>