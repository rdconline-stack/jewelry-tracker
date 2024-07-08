<script setup lang="ts">
const prop = defineProps<{
	id: number
}>()
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>();
const form = ref<boolean>(false)
const loading = ref(false);
const submitData = ref<{
	castId: number | null,
	weightRemnant: number | null,
	photoUrls: string | null,
	note: string | null,
}>({
	castId: null,
	weightRemnant: null,
	photoUrls: null,
	note: null,
})
const onSubmit = async () => {
	loading.value = true;
	submitData.value.castId = prop.id;
	const res = await useCast().upsertRemnant(submitData.value);
	if (res){
		emit('close', res);
	}
	loading.value = false
}
</script>

<template>
	<v-card width="300">
		<v-form
			v-model="form"
			@submit.prevent="onSubmit"
		>
			<v-card-title
				class="font-weight-bold text-body-2 d-flex flex-row ga-2 align-center "
			>
				<v-icon icon="mdi-plus"/>
				<div>{{ $t('addRemnant') }}</div>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2">
				<div class="py-2 pb-5 d-flex flex-row align-center justify-center">
					<UtilViewUpload
						@uploaded="args => {
							submitData.photoUrls = args
						}"
					/>
				</div>
				<v-text-field
					:readonly="loading"
					:label="$t('weight')"
					type="number"
					variant="outlined"
					:rules="[
						v => !!v || $t('needToFill'),
						v => v > 0 || $t('cannotSmallerThan') + '0'
					]"
					v-model="submitData.weightRemnant"
				/>
				<v-sheet height="15"></v-sheet>
				<v-textarea
					rows="2"
					:label="$t('remark')"
					variant="outlined"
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
					variant="elevated"
					:loading
					:disabled="loading || !form"
					:text="$t('submit')"
					type="submit"
				/>
			</v-card-actions>
		</v-form>

	</v-card>
</template>

<style scoped>

</style>