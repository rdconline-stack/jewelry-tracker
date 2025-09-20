<script
	setup
	lang="ts"
>
const prop = defineProps<{
	carts: any[]
}>();
const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'submit', res: any): void;
}>()
const title = $t('submitBuyStone')
const icon = 'check-outline';
const form = ref()
const payload = ref({
	staffCode: null,
	description: null,
	photoUrl: null,
	reference: null,
	exportType: null,
	details: prop.carts,
})

const loading = ref(false);
const submit = async () => {
	loading.value = true;
	const {valid} = await form.value.validate();
	if (valid) {
		const res = await useStone().createImport(payload.value);
		emit('submit', res);
	}
	loading.value = false;
}
</script>

<template>
	<v-form ref="form">
		<UtilDialogCard
			color="success"
			:title
			:icon
			@close="emit('close')"
		>
			<v-sheet
				width="400"
				class="d-flex flex-column ga-4 pa-2 text-body-2"
			>
				<div class="d-flex flex-row align-center justify-space-between">
					<pre>រូបភាពវិក្កយប័ត្រ</pre>
					<UtilViewUpload
						:width="160"
						:height="140"
						:crop="true"
						@uploaded="args => {
                            payload.photoUrl = args
                        }"
					/>
				</div>
				<div class="d-flex flex-row align-center justify-space-between text-body-2">
					<pre>តម្លៃទិញសរុប៖</pre>
					<div>
						<v-text-field
							reverse
							readonly
							width="180"
							variant="solo-inverted"
							hide-details
							class="font-weight-bold"
							:model-value="formatCurrency(sumKeys(carts, ['totalPrice']), 'standard',2)"
						></v-text-field>
					</div>
				</div>
				<div class="d-flex flex-row align-center justify-space-between text-body-2">
					<pre>លេខវក្កយបត្រយោង៖</pre>
					<div>
						<v-text-field
							reverse
							width="180"
							placeholder="reference"
							hide-details
							v-model="payload.reference"
						></v-text-field>
					</div>
				</div>
				<v-textarea
					label="description"
					rows="2"
					hide-details
					v-model="payload.description"
				/>
			</v-sheet>
			<template #submit>
				<v-btn
					variant="flat"
					text="buy"
					:loading="loading"
					@click="submit"
				></v-btn>
			</template>
		</UtilDialogCard>
	</v-form>
</template>

<style scoped>

</style>