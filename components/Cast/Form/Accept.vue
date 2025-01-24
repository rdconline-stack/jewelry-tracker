<script
	setup
	lang="ts"
>
import type {AcceptItem, ListCast} from "~/types/cast";
import {useArrayFilter, useDateFormat, useToNumber} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item: ListCast,
	icon: string
}>(), {});
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();
const submitData = ref<AcceptItem>({
	id: null,
	status: 'cast',
	weightEstimate: null,
	weightResult: null,
	weightActual: null,
	weightClean: null,
	weightRoot: null,
	weightShake: null,
	weightJewelry: null,
	weightDebris: 0,
	actualNetLevel: null,
	castDate: useDateFormat(new Date(), 'YYYY-MM-DD').value,
	note: null,
	photoUrls: null
});
const form = ref<boolean>();
const loading = ref(false);
const focusInput = ref();
const photos = ref<any[]>([]);
const notes = ref<string[]>(['ពុកគ្រឿង', 'ខុសទឹក']);
const dialog = ref(false);
const rules = {
	require: (value: any) => !!(value != undefined && value != null && value !== '') || $t('needToFill'),
	cannotBigger: (value: any, count: number) => value <= count || $t('cannotBiggerThan') + count,
	cannotSmaller: (value: any, count: number) => value >= count || $t('cannotSmallerThan') + count,
}
const confirmDialog = ref(false);
const castDate = ref(useDateFormat(new Date(), 'DD/MM/YYYY').value);
const focusOut = () => {
	submitData.value.weightResult = submitData.value.weightActual;
}
const uploadImage = (event: any) => {
	photos.value.push(event);
}
const removeImage = (event: any) => {
	if (photos.value && photos.value.length > 0) {
		photos.value = useArrayFilter(photos.value, (value: any) => value != event).value;
	}
}
const checkBeforeSubmit = () => {
	if (isWarning.value) {
		confirmDialog.value = true;
		return;
	}
	onSubmit();
}
const onSubmit = async () => {
	loading.value = true;
	submitData.value.id = prop.item.id;
	if (photos.value && photos.value.length > 0) {
		submitData.value.photoUrls = '';
		photos.value.forEach(value => {
			submitData.value.photoUrls += `${value};`
		})
	}
	const res = await useCast().acceptCast(submitData.value);
	if (res) {
		emit('close', res);
	}
	loading.value = false;
	confirmDialog.value = false;
}
const updateWeightAtBroken = () => {
	submitData.value.weightClean = submitData.value.weightResult;
	submitData.value.weightShake = submitData.value.weightResult;
	submitData.value.weightRoot = submitData.value.weightResult;
	submitData.value.weightJewelry = 0;
}
const updateCastDate = (date: Date) => {
	submitData.value.castDate = useDateFormat(date, 'YYYY-MM-DD').value;
	castDate.value = useDateFormat(date.toDateString(), 'DD/MM/YYYY').value
	dialog.value = false;
}
const resultLoss = computed(() => {
	return useToNumber(submitData.value.weightActual || 0).value - useToNumber(submitData.value.weightDebris || 0).value - useToNumber(submitData.value.weightResult || 0).value;
});
const cleanLoss = computed(() => {
	return useToNumber(submitData.value.weightResult || 0).value - useToNumber(submitData.value.weightClean || 0).value;
});
const shakeLoss = computed(() => {
	return useToNumber(submitData.value.weightClean || 0).value - useToNumber(submitData.value.weightShake || 0).value;
});
const balanceWeight = computed(() => {
	return useToNumber(submitData.value.weightShake || 0).value - useToNumber(submitData.value.weightJewelry || 0).value - useToNumber(submitData.value.weightRoot || 0).value;
});
const isWarning = computed(() => {
	return [resultLoss.value, cleanLoss.value, shakeLoss.value, balanceWeight.value]
			.some((v: number) => v < -5)
		|| (balanceWeight.value > 10);
});
const lossCheck = computed(() => {
	return resultLoss.value + cleanLoss.value + shakeLoss.value + balanceWeight.value;
});
onMounted(() => {
	submitData.value.weightEstimate = prop.item.weightEstimate;
	focusInput.value.focus();
});
watchEffect(() => {
	if (submitData.value.status === 'broken' && submitData.value.weightResult) {
		updateWeightAtBroken();
	}
})

</script>

<template>
	<v-form
		v-model="form"
	>
		<v-card>
			<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 font-weight-bold">
				<v-icon :icon="icon"/>
				<span>{{ $t('acceptCast') }}</span>
				<v-spacer/>
				<UtilMaterialView
					:code="<string>item.materialCode"
					:level="<number>item.netLevel"
				/>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-1 d-flex flex-row align-start ga-2">
				<v-sheet
					height="700"
					class="overflow-y-auto"
				>
					<CastActionPrint
						:item
						:hide-footer="true"
					/>
				</v-sheet>
				<v-sheet
					width="300"
					class="d-flex flex-column justify-start ga-2 pt-2"
				>
					<v-text-field
						:label="$t('weightEstimate')+ `(${$t('takeToCasted')})`"
						variant="outlined"
						type="number"
						readonly
						hide-spin-buttons
						hide-details
						append-inner-icon="mdi-barley"
						class="text-orange-darken-4"
						v-model="submitData.weightEstimate"
					/>
					<div class="text-center my-1">
						<v-btn-toggle
							variant="elevated"
							border
							divided
							mandatory
							v-model="submitData.status"
						>
							<v-btn
								value="cast"
								color="success"
								:text="$t('canUse')"
							/>
							<v-btn
								value="broken"
								color="error"
								:text="$t('damaged')"
							/>
						</v-btn-toggle>
					</div>
					<v-sheet>
						<v-text-field
							:label="$t('weight') + $t('actual')"
							variant="outlined"
							type="number"
							density="comfortable"
							hide-spin-buttons
							ref="focusInput"
							:readonly="loading"
							append-inner-icon="mdi-download"
							:rules="[
							rules.require,
							rules.cannotSmaller(submitData.weightActual, 1)
						]"
							v-model="submitData.weightActual"
							@focusin="$event.target.select()"
							@focusout="focusOut"
						>
							<template #append>
								<v-sheet
									width="80"
									class="text-body-2 text-end"
								>{{
										(submitData.weightEstimate && submitData.weightActual) ? (submitData.weightActual - submitData.weightEstimate) : ''
									}}
								</v-sheet>
							</template>
						</v-text-field>
					</v-sheet>
					<v-sheet>
						<v-text-field
							:label="$t('weight') + $t('result')"
							variant="outlined"
							type="number"
							hide-spin-buttons
							:readonly="loading"
							append-inner-icon="mdi-download-multiple"
							:rules="[
								rules.require,
								rules.cannotSmaller(submitData.weightResult, 1)
							]"
							v-model="submitData.weightResult"
							@focusin="$event.target.select()"
						>
							<template #append>
								<v-sheet
									width="80"
									class="text-caption text-end"
								>
									<UtilNumberLoss :value="resultLoss"/>
								</v-sheet>
							</template>
						</v-text-field>
					</v-sheet>
					<v-sheet>
						<v-text-field
							:label="$t('netLevel')"
							variant="outlined"
							type="number"
							density="comfortable"
							hide-spin-buttons
							:readonly="loading"
							append-inner-icon="mdi-percent"
							:rules="[
							rules.require,
							rules.cannotSmaller(submitData.actualNetLevel, 1),
							rules.cannotBigger(submitData.actualNetLevel, 100)
						]"
							v-model="submitData.actualNetLevel"
							@focusin="$event.target.select()"
						>
							<template #append>
								<v-sheet
									width="80"
									class="text-body-2 text-end"
								>{{
										submitData.actualNetLevel ? formatNumber(submitData.actualNetLevel - item.netLevel) : ''
									}}
								</v-sheet>
							</template>
						</v-text-field>
					</v-sheet>
					<v-sheet class="border-b mb-4 pb-2">
						{{ $t('result') }}:
						<UtilNumberLoss
							class="text-caption"
							:value="resultLoss"
						/>
					</v-sheet>
					<v-text-field
						:label="$t('weight') + $t('clean')"
						variant="outlined"
						type="number"
						density="comfortable"
						hide-spin-buttons
						append-inner-icon="mdi-broom"
						:disabled="submitData.status ===  'broken'"
						:readonly="loading"
						:rules="[
							rules.require,
							rules.cannotSmaller(submitData.weightClean, 1)
						]"
						v-model="submitData.weightClean"
						@focusin="$event.target.select()"
					>
						<template #append>
							<v-sheet
								width="80"
								class="text-caption text-end"
							>
								♻️ {{ cleanLoss }}
							</v-sheet>
						</template>
					</v-text-field>
					<v-text-field
						:label="$t('weight') + $t('shake')"
						variant="outlined"
						type="number"
						density="comfortable"
						hide-spin-buttons
						append-inner-icon="mdi-radiator"
						:disabled="submitData.status ===  'broken'"
						:readonly="loading"
						:rules="[
						rules.require,
						rules.cannotSmaller(submitData.weightShake, 1)
					]"
						v-model="submitData.weightShake"
						@focusin="$event.target.select()"
					>
						<template #append>
							<v-sheet
								width="80"
								class="text-caption text-end"
							>
								<UtilNumberLoss
									v-if="submitData.weightClean && submitData.weightShake"
									:value="shakeLoss"
								/>
							</v-sheet>
						</template>
					</v-text-field>
					<v-sheet class="d-flex ga-1">
						
						<v-text-field
							:label="$t('weight') + $t('root')"
							variant="outlined"
							type="number"
							density="comfortable"
							hide-spin-buttons
							append-inner-icon="mdi-screw-machine-flat-top"
							:disabled="submitData.status ===  'broken'"
							:readonly="loading"
							:rules="[
							rules.require,
							rules.cannotSmaller(submitData.weightRoot, 0)
						]"
							v-model="submitData.weightRoot"
							@focusin="$event.target.select()"
						>
						</v-text-field>
						<v-text-field
							:label="$t('weight') + $t('jewelry')"
							variant="outlined"
							type="number"
							density="comfortable"
							hide-spin-buttons
							append-inner-icon="mdi-necklace"
							:disabled="submitData.status ===  'broken'"
							:readonly="loading"
							:rules="[
							rules.require,
							rules.cannotSmaller(submitData.weightJewelry, 0)
						]"
							v-model="submitData.weightJewelry"
							@focusin="$event.target.select()"
						>
						</v-text-field>
					</v-sheet>
					<v-sheet
						class="text-caption text-indigo-darken-3 font-weight-bold text-end border-b-md"
					>
						<UtilNumberLoss
							:value="balanceWeight"
						/>
					</v-sheet>
				</v-sheet>
				<v-sheet
					width="360"
					class="pt-2"
				>
					<div>
						<v-text-field
							class="font-weight-bold text-indigo"
							:label="$t('castCreatedAt')"
							reverse
							readonly
							v-model="castDate"
						>
							<template #prepend>
								<v-btn @click="dialog = true">{{ $t('castActualAt') }}</v-btn>
							</template>
						</v-text-field>
					</div>
					<UtilUploadMulti
						:no-select="true"
						@update:uploaded="uploadImage"
						@update:remove="removeImage"
					/>
					<div class="pa-2">
						<CastUtilNote
							:notes
							@change="note => {
								submitData.note = note
							}"
						/>
					</div>
				</v-sheet>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="emit('close', null)"
				/>
				<v-spacer/>
				<v-dialog
					width="auto"
					v-model="confirmDialog"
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
							{{ $t('abnormal') }}
						</v-banner-text>
						
						<template v-slot:actions>
							<UtilBtnClose
								:text="$t('cancel')"
								@close="confirmDialog=false"
							/>
							<v-sheet width="20"/>
							<UtilBtnSubmit
								:text="$t('submit')"
								:loading="loading"
								@click="onSubmit"
							></UtilBtnSubmit>
						</template>
					</v-banner>
				</v-dialog>
				<span>
					<span v-if="isWarning">❓</span>
					<UtilNumberLoss :value="lossCheck"/>
				</span>
				<v-btn
					variant="flat"
					:disabled="!form"
					:loading="loading"
					:text="$t('submit')"
					@click="checkBeforeSubmit"
					append-icon="mdi-arrow-down-bold-box-outline"
				/>
			</v-card-actions>
		</v-card>
	</v-form>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<UtilDatePicker @change="updateCastDate"/>
	</v-dialog>
</template>

<style scoped>

</style>