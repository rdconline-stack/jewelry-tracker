<script setup lang="ts">
import type {ListCast, AcceptItem} from "~/types/cast";
import {useArrayFilter, useToNumber} from "@vueuse/core";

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
	weightDebris: null,
	note: null,
	photoUrls: null
});
const form = ref<boolean>();
const loading = ref(false);
const focusInput = ref();
const photos = ref<any[]>([]);
const notes = ref<string[]>(['ពុកគ្រឿង', 'ខុសទឹក'])
const rules = {
	require: (value: any) => !!(value != undefined && value != null && value !== '') || $t('needToFill'),
	cannotBigger: (value: any, count: number) => value <= count || $t('cannotBiggerThan') + count,
	cannotSmaller: (value: any, count: number) => value >= count || $t('cannotSmallerThan') + count,
}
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
		loading.value = false;
	}
}
const updateWeightAtBroken = () => {
	submitData.value.weightClean = submitData.value.weightResult;
	submitData.value.weightShake = submitData.value.weightResult;
	submitData.value.weightRoot = submitData.value.weightResult;
	submitData.value.weightJewelry = 0;
}
const balanceWeight = computed(()=>{
	return useToNumber(submitData.value.weightJewelry || 0).value + useToNumber(submitData.value.weightRoot || 0).value - useToNumber(submitData.value.weightShake || 0).value;
});
const balanceAfterDebris = computed(()=>{
	return useToNumber(submitData.value.weightClean || 0).value + useToNumber(submitData.value.weightDebris || 0).value - useToNumber(submitData.value.weightResult || 0).value;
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
		@submit.prevent="onSubmit"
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
			<v-card-text class="pa-3 d-flex flex-row ga-2">
				<v-sheet width="220" class="d-flex flex-column ga-2">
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
						<v-btn-toggle variant="elevated" border divided mandatory v-model="submitData.status">
							<v-btn value="cast" color="success" :text="$t('canUse')"/>
							<v-btn value="broken" color="error" :text="$t('damaged')"/>
						</v-btn-toggle>
					</div>
					<v-text-field
						:label="$t('weight') + $t('actual')"
						variant="outlined"
						type="number"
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
								width="60"
								class="text-body-2 text-end"
								v-if="submitData.weightEstimate && submitData.weightActual"
							>{{ submitData.weightActual - submitData.weightEstimate }}
							</v-sheet>
						</template>
					</v-text-field>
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
<!--						<template #append>-->
<!--							<v-sheet width="60"-->
<!--									 class="text-body-2 text-end"-->
<!--									 v-if="submitData.weightActual && submitData.weightResult"-->
<!--							>{{ submitData.weightResult - submitData.weightActual }}-->
<!--							</v-sheet>-->
<!--						</template>-->
					</v-text-field>
					<v-text-field
						:label="$t('weight') + $t('debris')"
						append-inner-icon="mdi-dots-hexagon"
						variant="outlined"
						type="number"
						hide-spin-buttons
						:readonly="loading"
						:rules="[
							rules.require,
							rules.cannotSmaller(submitData.weightDebris, 0)
						]"
						v-model="submitData.weightDebris"
						@focusin="$event.target.select()"
					>
<!--						<template #append>-->
<!--							<v-sheet width="60"-->
<!--									 class="text-body-2 text-end"-->
<!--									 v-if="submitData.weightActual && submitData.weightResult"-->
<!--							>{{ submitData.weightResult - submitData.weightActual }}-->
<!--							</v-sheet>-->
<!--						</template>-->
					</v-text-field>
					<v-text-field
						:label="$t('weight') + $t('clean')"
						variant="outlined"
						type="number"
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
								width="60"
								class="text-body-2 text-end"
								v-if="submitData.weightClean"
							>
								{{balanceAfterDebris}}
							</v-sheet>
						</template>
					</v-text-field>
					<v-text-field
						:label="$t('weight') + $t('shake')"
						variant="outlined"
						type="number"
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
								width="60"
								class="text-body-2 text-end"
								v-if="  submitData.weightClean && submitData.weightShake"
							>{{ submitData.weightShake - submitData.weightClean }}
							</v-sheet>
						</template>
					</v-text-field>
					<v-text-field
						:label="$t('weight') + $t('root')"
						variant="outlined"
						type="number"
						hide-spin-buttons
						append-inner-icon="mdi-screw-machine-flat-top"
						:disabled="submitData.status ===  'broken'"
						:readonly="loading"
						:rules="[
						rules.require,
						rules.cannotSmaller(submitData.weightRoot, 1)
					]"
						v-model="submitData.weightRoot"
						@focusin="$event.target.select()"
					>

					</v-text-field>
					<v-text-field
						:label="$t('weight') + $t('jewelry')"
						variant="outlined"
						type="number"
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
						<template #append>
							<v-sheet
								width="60"
								class="text-body-2 text-indigo-darken-3 font-weight-bold text-end"
								v-if="submitData.weightShake && submitData.weightRoot && submitData.weightJewelry"
							>{{ balanceWeight}}
							</v-sheet>
						</template>
					</v-text-field>
				</v-sheet>
				<v-sheet width="400">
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
				<v-btn
					variant="flat"
					:disabled="!form"
					:loading="loading"
					type="submit"
					:text="$t('submit')"
					append-icon="mdi-arrow-down-bold-box-outline"
				/>
			</v-card-actions>
		</v-card>
	</v-form>
</template>

<style scoped>

</style>