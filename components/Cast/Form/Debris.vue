<script setup lang="ts">
import type {ListCast} from "~/types/cast";

const prop = withDefaults(defineProps<{
	item: ListCast;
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
	weightDebris: number | null;
	weightRoot: number | null;
	weightJewelry: number | null;
	note: string | null;
}>({
	id: prop.item.id,
	photoUrls: null,
	weightDebris: null,
	weightJewelry: null,
	weightRoot: null,
	note: null,
});
const Ref = ref();
const submit = async () => {
	loading.value = true;
	const res = await useCast().modifyWeightDebris(submitData.value);
	if (res) {
		emit('close', res);
	}
	loading.value = false;

}
onMounted(() => {
	Ref.value.focus();
	submitData.value.weightJewelry = prop.item.weightJewelry
	submitData.value.weightDebris = prop.item.weightDebris
	submitData.value.weightRoot = prop.item.weightRoot
})
</script>

<template>
	<v-card width="400">
		<v-form
			v-model="form"
			@submit.prevent="submit"
		>
			<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 font-weight-bold">
				<v-icon :icon/>
				<span>{{ title }}</span>
				<v-chip color="indigo" class="font-weight-bold">{{ item.remark }}</v-chip>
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
				<v-text-field
					variant="outlined"
					:label="$t('weight') + $t('debris')"
					type="number"
					hide-spin-buttons
					ref="Ref"
					@focusin="$event.target.select()"
					:rules="[
						v => !!v || $t('needToFill'),
						v => v >= 0 || $t('cannotSmallerThan') + '1'
					]"
					v-model="submitData.weightDebris"
				/>
				<div class="d-flex flex-row ga-2 align-center pb-4">
					<v-text-field
						variant="outlined"
						:label="$t('weight') + $t('root')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						:rules="[
							v => !!v || $t('needToFill'),
							v => v >= 0 || $t('cannotSmallerThan') + '1'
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
							v => !!v || $t('needToFill'),
							v => v >= 0 || $t('cannotSmallerThan') + '1'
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
</template>

<style scoped>

</style>