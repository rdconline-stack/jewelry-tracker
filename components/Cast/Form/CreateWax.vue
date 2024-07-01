<script setup lang="ts">
import type {EstimateItem, WaxSubmit} from "~/types/cast";
import {useArrayFilter, useArrayFind, useToNumber} from "@vueuse/core";
import type {IntRange} from "~/types/util";

const prop = defineProps<{
	items: number[];
	materialCode: string;
	netLevel: IntRange<0, 100>;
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
});
const factor = ref<number>(0);
const photos = ref<any[]>([]);
const form = ref(false);
const title = ref($t('setupWax'));
const loading = ref(false);
const refRemark = ref();
const estimateItems = useState<EstimateItem[]>('castEstimate');
const updatedType = (event: any) => {
	if (event === 'byCast') {
		submitData.value.remark = null;
		refRemark.value.focus();
	} else if (event === 'byManually') {
		submitData.value.remark = 0;
		submitData.value.weightEstimate = 0;
		submitData.value.weightWax = 0
	}
}
const rules = {
	smallest: (value: any) => {
		switch (submitData.value.type) {
			case 'byCast':
				return value > 0 || $t('cannotSmallerThan') + '1'
			case 'byManually':
				return value >= 0 || $t('cannotSmallerThan') + '0'
			default:
				return true;
		}
	},
	require: (value: any) => !!(value != undefined && value != null && value !== '') || $t('needToFill'),
	cannotBigger: (value: any, count: number) => value <= count || $t('cannotBiggerThan') + count,
	cannotSmaller: (value: any, count: number) => value >= count || $t('cannotSmallerThan') + count,
}
const estimateComputed = () => {
	let filtered: any = {};
	if (estimateItems.value && estimateItems.value.length > 0) {
		filtered = useArrayFind(estimateItems.value, (value: any) => (
			value.materialCode === prop.materialCode
			&& value.netLevel === prop.netLevel
		)).value;
		factor.value = filtered.factor;
	}
}
const updatedWax = () => {
	if (submitData.value.weightWax) {
		submitData.value.weightEstimate = useToNumber(submitData.value.weightWax).value * factor.value;
	}
}
const uploadedPhoto = (event: any) => {
	console.log('uploaded', event);
	photos.value.push(event);
}
const removePhoto = (event: any) => {
	console.log('remove', event);
	if (photos.value && photos.value.length > 0) {
		photos.value = useArrayFilter(photos.value, (value: any) => value != event).value;
	}
}
const onSubmit = () => {
	loading.value = true;
	submitData.value.materialCode = prop.materialCode;
	submitData.value.netLevel = prop.netLevel;
	submitData.value.waxingDetails = prop.items;
	if (photos.value && photos.value.length > 0) {
		submitData.value.photoUrls = '';
		photos.value.forEach(value => {
			submitData.value.photoUrls += `${value};`
		})
	}
	setTimeout(() => {
		loading.value = false;
		emit('off', submitData.value);
	}, 800)
}
onMounted(() => {
	estimateComputed();
	refRemark.value.focus();
})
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
				<v-spacer/>
				<UtilMaterialView :level="netLevel" :code="materialCode"/>
			</v-card-title>
			<v-divider/>
			<div class="d-flex flex-row">
				<v-sheet width="350" class=" ga-2 pa-2">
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
							rules.require,
							rules.smallest,
							rules.cannotBigger(submitData.remark, 99)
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
							prepend-inner-icon="mdi-barley"
							hide-spin-buttons
							:rules="[
								rules.require,
								rules.cannotSmaller(submitData.weightWax, 0)
							]"
							@update:model-value="updatedWax"
						>
							<template #append-inner>
								<strong class="text-orange-darken-3">x{{ factor }}</strong>
							</template>
						</v-text-field>
						<v-text-field
							:label="$t('weightEstimate')"
							variant="outlined"
							type="number"
							class="font-weight-bold"
							readonly
							:model-value="submitData.weightEstimate"
							append-inner-icon="mdi-gold"
							hide-spin-buttons
							prefix="≈"
						/>
					</div>
					<div class="my-4"></div>
					<v-textarea
						variant="outlined"
						:label="$t('remark')"
						rows="2"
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
			<div>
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