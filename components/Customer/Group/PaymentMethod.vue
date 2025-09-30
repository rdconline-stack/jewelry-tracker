<script
	setup
	lang="ts"
>
import type {PaymentMethod} from "~/types/model/payment-method";

const emit = defineEmits<{
	(e: 'add', item: PaymentMethod): void
	(e: 'close'): void
}>();
const form = ref()
const paymentMethod = ref<PaymentMethod>({
	qrcode: null,
	walletName: null,
	accountName: null,
});
const add = async () => {
	const {valid} = await form.value.validate();
	if (valid && paymentMethod.value.qrcode) {
		emit('add', paymentMethod.value);
	}
}
</script>

<template>
	<UtilDialogCard
		title="Payment Method"
		icon="palette-swatch-outline"
		@close="emit('close')"
	>
		<v-form ref="form">
			<div class="d-flex flex-column ga-3 pa-2">
				<div class="d-flex flex-row justify-space-between align-center">
					<pre>QR Code:</pre>
					<UtilViewUpload
						:width="160"
						:height="160"
						:crop="true"
						:avatar-crop="true"
						@uploaded="args => {
                          paymentMethod.qrcode = args
                        }"
					/>
				</div>
				<div>
					<v-text-field
						min-width="320"
						:rules="[
							v=> needInputField(v),
							v => specificSignValid(v)
						]"
						v-model="paymentMethod.walletName"
					>
						<template #prepend>
							<v-sheet width="130">
								Wallet Name:
							</v-sheet>
						</template>
					</v-text-field>
				</div>
				<div>
					<v-text-field
						min-width="320"
						:rules="[
							v=> needInputField(v),
							v => specificSignValid(v)
						]"
						v-model="paymentMethod.accountName"
					>
						<template #prepend>
							<v-sheet width="130">
								Account Name:
							</v-sheet>
						</template>
					</v-text-field>
				</div>
			</div>
		</v-form>

		<template #submit>
			<v-btn
				text="add"
				append-icon="mdi-plus"
				@click="add"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>