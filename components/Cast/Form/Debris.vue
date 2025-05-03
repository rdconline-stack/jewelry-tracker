<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item: any;
	icon?: string;
	title?: string;
}>(), {
	icon: '',
	title: ''
});
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
}>()
const form = ref<boolean>();
const loading = ref(false)
const submitData = ref<{
	id: number;
	photoUrls: string | null;
	weightResult: null | number,
	weightActual: null | number,
	weightClean: null | number,
	weightRoot: null | number,
	weightShake: null | number,
	weightJewelry: null | number,
	weightDebris: null | number,
	castDate: null | string,
	actualNetLevel: number | null,
	note: string | null;
	
}>({
	id: prop.item.id,
	photoUrls: null,
	weightResult: null,
	weightActual: null,
	weightClean: null,
	weightRoot: null,
	weightShake: null,
	weightJewelry: null,
	weightDebris: 0,
	note: null,
	actualNetLevel: null,
	castDate: null
});
const Ref = ref();

const dialog = ref(false);
const updateCastDate = (date: Date) => {
	submitData.value.castDate = useDateFormat(date, 'YYYY-MM-DD').value;
	dialog.value = false;
}

const submit = async () => {
	loading.value = true;
	const res = await useCast().modifyWeightDebris(submitData.value);
	if (res) {
		emit('close', res);
	}
	loading.value = false;
	
}
onMounted(() => {
	console.log(prop.item)
	Ref.value.focus();
	submitData.value.weightJewelry = prop.item.weightJewelry
	submitData.value.weightRoot = prop.item.weightRoot
	submitData.value.weightResult = prop.item.weightResult
	submitData.value.weightActual = prop.item.weightActual
	submitData.value.weightClean = prop.item.weightClean
	submitData.value.weightShake = prop.item.weightShake
	submitData.value.castDate = prop.item.castDate
	submitData.value.actualNetLevel = prop.item.actualNetLevel
})
</script>

<template>
	<v-card min-width="400">
		<v-form
			v-model="form"
			@submit.prevent="submit"
		>
			<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 font-weight-bold">
				<v-icon :icon/>
				<span>{{ title }}</span>
				<div></div>
				<v-chip
					color="indigo"
					class="font-weight-bold"
				>{{ item.remark }}
				</v-chip>
				<span>{{ item.entryNumber }}</span>
				<v-spacer/>
				<UtilMaterialView
					:code="<string>item.materialCode"
					:level="<number>item.netLevel"
				/>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2">
				<div class="d-flex text-center flex-row justify-center align-center mb-4">
					<UtilViewUpload
						@uploaded="args => {
							submitData.photoUrls = args
						}
						"
					/>
				</div>
				<div>
					<v-text-field
						class="font-weight-bold text-indigo"
						:label="$t('castCreatedAt')"
						reverse
						readonly
						:model-value="submitData.castDate"
					>
						<template #prepend>
							<v-btn @click="dialog = true">{{ $t('castActualAt') }}</v-btn>
						</template>
					</v-text-field>
				</div>
				<div class="d-flex flex-row ga-2 align-center justify-space-between pb-4">
					<div>
						{{ $t('netLevel') + $t('cast') + $t('actual') }}
					</div>
					<div>
						<v-text-field
							width="120"
							variant="outlined"
							type="number"
							hide-spin-buttons
							@focusin="$event.target.select()"
							suffix="%"
							:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '1'
						]"
							v-model="submitData.actualNetLevel"
						/>
					</div>
				</div>
				<div class="d-flex flex-row ga-2 align-center pb-4">
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('actual')"
						type="number"
						hide-spin-buttons
						ref="Ref"
						@focusin="$event.target.select()"
						:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '1'
						]"
						v-model="submitData.weightActual"
					/>
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('result')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '1'
						]"
						v-model="submitData.weightResult"
					/>
				</div>
				<div class="d-flex flex-row ga-2 align-center pb-4">
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('clean')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '1'
						]"
						v-model="submitData.weightClean"
					/>
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('shake')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '1'
						]"
						v-model="submitData.weightShake"
					/>
				</div>
				<div class="d-flex flex-row ga-2 align-center pb-4">
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('root')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '1'
						]"
						v-model="submitData.weightRoot"
					/>
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('jewelry')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						:rules="[
							(v: any) => !!v || $t('needToFill'),
							(v: any) => v >= 0 || $t('cannotSmallerThan') + '0'
						]"
						v-model="submitData.weightJewelry"
					/>
				</div>
				<v-textarea
					class="mt-2"
					:label="$t('remark')"
					variant="outlined"
					rows="2"
					hide-details
					v-model="submitData.note"
				/>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="emit('close', null)"
				/>
				<v-spacer/>
				<v-btn
					:disabled="!form ||  loading"
					:loading
					variant="flat"
					:text="$t('submit')"
					append-icon="mdi-arrow-down"
					type="submit"
				/>
			</v-card-actions>
		</v-form>
	</v-card>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<CastUtilEditCastDate
			:complete-at="item.completedAt"
			@change="updateCastDate"
		/>
	</v-dialog>
</template>

<style scoped>

</style>
