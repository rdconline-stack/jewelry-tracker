<script
	setup
	lang="ts"
>

const props = defineProps<{
	materialId: number
}>();
const emit = defineEmits<{
	(e: 'close', item?: any): void
}>();
const loading = ref(false);
const submitData = ref<any>({
	materialId: null,
	photoUrls: null,
	quantity: 0,
	note: null
});

const form = ref()
const onSubmit = async () => {
	loading.value = true;
	submitData.value.materialId = props.materialId
	const res = await useMaterial().upsertMaterialStock(submitData.value);
	if (res) {
		emit('close', res)
	}
	loading.value = false
}

</script>

<template>
	<UtilDialogCard
		:title=" $t('add') + ' ' + $t('stock')"
		icon="plus-box-multiple"
		@close="emit('close')"
	>
		<v-form v-model="form">
			<div class="pa-2 d-flex flex-column ga-2">
				<div class="d-flex justify-center align-center mb-5">
					<UtilViewUpload
						:crop="true"
						:width="200"
						@uploaded="args => {
                        submitData.photoUrls = args
                    }"
					/>
				</div>
				<v-text-field
					width="280"
					variant="outlined"
					type="number"
					:label="$t('weight')"
					v-model.number="submitData.quantity"
					:rules="[
					(v: number) => !!(v !== undefined && v !== null) || $t('needToFill'),
					(v: number)=> v >0 || $t('atLeast') +  1
				]"
					@focusin="$event.target.select()"
				></v-text-field>
				<v-textarea
					rows="2"
					variant="outlined"
					:label="$t('description')"
					v-model="submitData.note"
				></v-textarea>
			</div>
		</v-form>
		<template #submit>
			<v-btn
				variant="elevated"
				elevation="5"
				:text="$t('submit')"
				append-icon="mdi-arrow-down"
				color="success"
				:disabled="!form || loading"
				:loading="loading"
				@click="onSubmit"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>