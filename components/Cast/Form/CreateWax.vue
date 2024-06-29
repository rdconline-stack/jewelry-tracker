<script setup lang="ts">
import type {WaxSubmit} from "~/types/cast";

const prop = defineProps<{
	items: number[];
}>();
const emit = defineEmits<{
	(e: 'off', item: any): void;
}>()
const submitData = ref<WaxSubmit>({
	type: 'byCast',
	remark: null,
	materialCode: null,
	netLevel: null,
	photoUrls: null,
	waxingDetails: [],
	weightWax: 0,
	weightEstimate: 0,
	note: null,
})
const form = ref(false);
const title = ref($t('setupWax'));
const loading = ref(false);
const refRemark = ref();
const updatedType = (event: any) => {
	if (event == 'byManually') {
		submitData.value.remark = 0;
	} else {
		submitData.value.remark = null;
		refRemark.value.focus();
	}
}
const updatedWax = () => {
	if (submitData.value.weightWax){
		submitData.value.weightEstimate = submitData.value.weightWax * 15
	}
}
const removePhoto = (event: any)=> {
	console.log('remove',event)
}
const uploadedPhoto = (event: any)=> {
	console.log('uploaded',event)
}
const onSubmit = () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false
	}, 800)
}
</script>

<template>
	<v-card>
		<v-form
			v-model="form"
			@submit.prevent="onSubmit"
		>
			<v-card-title
				class="text-body-2 d-flex flex-row align-center ga-2"
			>
				<v-icon
					icon="mdi-plus-box-outline"
				/>
				<strong>{{ title }}</strong>
			</v-card-title>
			<v-divider/>
			<div class="d-flex flex-row">
				<v-sheet width="300" class=" ga-2 pa-2">
					<div class="d-flex flex-row justify-center pb-4">
						<v-btn-toggle
							v-model="submitData.type"
							divided
							border
							mandatory
							rounded
							@update:model-value="updatedType"
						>
							<v-btn
								prepend-icon="mdi-fire"
								:text="$t('byCast')"
								value="byCast"
							/>
							<v-btn
								prepend-icon="mdi-account-star-outline"
								:text="$t('byManually')"
								value="byManually"
							/>
						</v-btn-toggle>
					</div>
					<v-text-field
						:label="$t('castNumber')"
						variant="outlined"
						:readonly="submitData.type === 'byManually'"
						type="number"
						v-model="submitData.remark"
						append-inner-icon="mdi-counter"
						hide-spin-buttons
						ref="refRemark"
						:rules="[
							v =>  v >= 0 || $t('cannotSmallerThan') + '0',
							v =>  !!( v != undefined  && v != null )  || $t('needToFill') ,
							v =>  v < 100 || $t('cannotBiggerThan') + '99',
						]"
					/>
					<div class="my-4"></div>
					<div class="d-flex flex-row ga-1">
						<v-text-field
							:label="$t('weightWax')"
							variant="outlined"
							type="number"
							:readonly="submitData.type === 'byManually'"
							v-model="submitData.weightWax"
							append-inner-icon="mdi-barley"
							hide-spin-buttons
							:rules="[
								v =>  v >= 0 || $t('cannotSmallerThan') + '0',
								v =>  !!( v != undefined  && v != null )  || $t('needToFill') ,
							]"
							@update:model-value="updatedWax"
						/>
						<v-text-field
							:label="$t('weightEstimate')"
							variant="outlined"
							type="number"
							class="font-weight-bold"
							readonly
							v-model="submitData.weightEstimate"
							append-inner-icon="mdi-sigma"
							hide-spin-buttons
						/>
					</div>
					<v-textarea
						variant="outlined"
						:label="$t('remark')"
						rows="2"
						hide-details
						v-model="submitData.note"
					/>
				</v-sheet>
				<v-sheet width="400">
					<UtilUploadMulti
						:noSelect="true"
						@update:uploaded="uploadedPhoto"
						@update:remove="removePhoto"
					/>
				</v-sheet>
			</div>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="emit('off', null)"
				/>
				<v-spacer/>
				<v-btn
					:loading="loading"
					:disabled="loading || !form"
					:text="$t('submit')"
					variant="flat"
					type="submit"
				/>
			</v-card-actions>
		</v-form>
	</v-card>
</template>

<style scoped>

</style>