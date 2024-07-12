<script setup lang="ts">
import type {CastDetail} from "~/types/cast";

const prop = withDefaults(defineProps<{
	item: CastDetail,
	icon?: string,
	title?: string,
}>(), {
	icon: 'mdi-alert-box-outline',
	title: $t('damaged') + $t('jewelry')
});
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>()
const notes = ref<string[]>(['ពុកគ្រឿង'])
const width = ref<number>(200);
const height = ref<number>(180);
const submitData = ref<any>({
	id: null,
	photoUrls: null,
	weightResult: null,
	note: null,
	status: 'broken'
});
const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	submitData.value.id = prop.item.id;
	const res = await useCast().submitDetail(submitData.value);
	if (res) {
		emit('close', res);
		loading.value = false
	}
}
</script>

<template>
	<v-card min-width="300">
		<v-card-title class="d-flex flex-row ga-2 align-center text-body-2">
			<v-icon :icon/>
			<b>{{ title }}</b>
			{{ item.jewelryCode }}?
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-2 d-flex flex-column align-content-center ga-2">
			<div class="text-center d-flex justify-center">
				<UtilViewUpload
					:width
					:height
					:crop="true"
					@uploaded="value => {
						submitData.photoUrls = value
					}"
				/>
			</div>
			<v-text-field
				:label="$t('weight')"
				type="number"
				variant="outlined"
				hide-spin-buttons
				:rules="[
					v => v >= 0 ||$t('cannotSmallerThan')+ '0'
				]"
				v-model="submitData.weightResult"
			></v-text-field>
			<CastUtilNote
				:notes
				@change="note => {
					submitData.note = note;
				}"
			/>
		</v-card-text>
		<v-divider />
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			/>
			<v-spacer/>
			<v-btn
				:loading="loading"
				:disabled="loading"
				:text="$t('submit')"
				variant="elevated"
				@click="onSubmit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>