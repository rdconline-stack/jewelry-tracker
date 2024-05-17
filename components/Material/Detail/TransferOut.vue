<script setup lang="ts">
const props = defineProps<{
	item: any
}>();
const emits = defineEmits(['close']);
const loading = ref(false);
const form = ref<boolean>(false);
const submitData = ref<any>({
	photoUrls: null,
	materialId: null,
	quantity: 0,
	toUserId: null,
	note: null
});

const onSubmit = async () => {
	loading.value = true;
	submitData.value.materialId = props.item.id;
	const res = await useMaterial().createTransferMaterial(submitData.value);
	if (res) {
		emits('close', submitData);
	}
	loading.value = false;
}
</script>

<template>
	<v-card>
		<v-form
			v-model="form"
			@submit.prevent="onSubmit"
		>
			<v-card-title class="font-weight-bold text-body-2 text-indigo d-flex align-center ga-2 pa-3">
				<v-icon>mdi-upload</v-icon>
				<span>{{ $t('transferOut') }}</span>
			</v-card-title>
			<v-divider></v-divider>
			<v-card-text
				class="pa-3"
			>
				<div class="pa-3 d-flex justify-center">
					<UtilViewUpload
						:crop="true"
						@uploaded="args => {
		                        submitData.photoUrls = args
		                    }"
					/>
				</div>
				<div class="pb-5">
					<UtilAccountUserPick
						:label="$t('transferTo')"
						@selected="arg => {
		                        submitData.toUserId = arg;
		                    }"
					/>
				</div>
				<div class="text-body-2 pb-5">{{ $t('current') + ' ' + $t('stock') }}៖ <b>{{ item.quantity }}</b></div>
				<v-text-field
					prepend-inner-icon="mdi-weight"
					class="font-weight-bold"
					variant="outlined"
					type="number"
					:label=" $t('weight')+ ' ' +$t( 'transferOut')"
					:rules="[
						v => v > 0 || $t('needBiggerThan') + ' 0',
						v => v <= item.quantity || $t('cannotBiggerThan') + ` ${item.quantity}`
					]"
					reverse
					@focusin="$event.target.select()"
					hide-spin-buttons
					v-model="submitData.quantity"
				></v-text-field>
				<v-sheet height="10"></v-sheet>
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
					variant="text"
					:text="$t('close')"
					color="error"
					@click="emits('close', null)"
				></v-btn>
				<v-spacer></v-spacer>
				<v-btn
					variant="elevated"
					:disabled="!form || !submitData.toUserId"
					elevation="5"
					:text="$t('submit')"
					:loading="loading"
					type="submit"
				></v-btn>
			</v-card-actions>
		</v-form>
	</v-card>
</template>

<style scoped>

</style>