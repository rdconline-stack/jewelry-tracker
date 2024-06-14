<script setup lang="ts">

const props = defineProps<{
	materialId: number
}>();
const emits = defineEmits(['close']);
const loading = ref(false);
const submitData = ref<any>({
	materialId: null,
	photoUrls: null,
	quantity: 0,
	note: null
});
const onSubmit = async () => {
	loading.value = true;
	submitData.value.materialId = props.materialId
	const res = await useMaterial().upsertMaterialStock(submitData.value);
	if (res) {
		emits('close', res)
	}
	loading.value = false
}

</script>

<template>
	<v-card width="350">
		<v-card-title class="font-weight-bold text-body-2 pa-3 ga-3 d-flex align-center">
			<v-icon>mdi-plus-box-multiple</v-icon>
			<span>{{ $t('add')+ ' ' + $t('stock') }}</span>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-2">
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
				variant="outlined"
				type="number"
				:label="$t('weight')"
				v-model.number="submitData.quantity"
				@focusin="$event.target.select()"
			></v-text-field>
			<v-textarea
				rows="2"
				variant="outlined"
				:label="$t('description')"
				v-model="submitData.note"
			></v-textarea>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				variant="text"
				color="error"
				@click="emits('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
			<v-btn
				variant="elevated"
				elevation="5"
				:text="$t('submit')"
				append-icon="mdi-arrow-down"
				color="success"
				:disabled="!submitData.quantity"
				:loading="loading"
				@click="onSubmit"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>