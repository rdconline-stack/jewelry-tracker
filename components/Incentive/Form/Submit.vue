<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close', response?: any): void;
}>()
const prop = defineProps<{
	arrayObj: any[]
}>()
const submitData = ref({
	customerGroup: prop.arrayObj[0].customerGroup,
	invoices: prop.arrayObj.map((item: any) => {
		return {
			invoiceNumber: item.invoiceNumber,
			laborCost: item.amount.laborCost,
			additionalLaborCost: 0,
		}
	}),
	totalAmount: (prop.arrayObj ?? []).reduce((acc, cur) => acc + cur.amount.totalPayment, 0),
	totalLaborCost: (prop.arrayObj ?? []).reduce((acc, cur) => acc + cur.amount.laborCost, 0),
	totalAdditionalLaborCost: (prop.arrayObj ?? []).reduce((acc, cur) => acc + cur.additionalLaborCost, 0),
	percentIncentive: 10,
	totalIncentiveAmount: 0,
});
const form = ref();
const loading = ref(false);

const totalIncentiveAmount = computed(() => Number(submitData.value.totalLaborCost + submitData.value.totalAdditionalLaborCost) * Number(submitData.value.percentIncentive) / 100);
const submit = async () => {
	submitData.value.totalIncentiveAmount = Number(submitData.value.totalLaborCost) * Number(submitData.value.percentIncentive) / 100;
	const validate = ref(true);
	const response = ref(null)
	Object.entries(submitData.value).forEach((value) => {
		if (!value) {
			validate.value = false
		}
	})
	if (validate.value && !loading.value) {
		loading.value = true;
		response.value = await useSale().createdIncentive(submitData.value);
	}
	if (response.value) {
		emit('close', response.value);
	}
	loading.value = false;
}
</script>

<template>
	<v-form v-model="form">
		<UtilDialogCard
			title="Submit To Create!"
			icon="format-align-top"
			@close="emit('close')"
		>
			<div class="d-flex flex-column ga-3 pa-1">
				<div>
					<v-text-field
						:label="$t('group')"
						:model-value="submitData.customerGroup"
						readonly
						hide-details
					/>
				</div>
				<div class="d-flex flex-row align-center ga-1">
					<div>
						<v-text-field
							class="font-weight-bold text-accent"
							reverse
							readonly
							:model-value="formatCurrency(submitData.totalLaborCost)"
							width="150"
							:label="$t('total') + $t('laborCost')"
						/>
					</div>
					<div>
						<v-text-field
							reverse
							:model-value="formatCurrency(submitData.totalAdditionalLaborCost)"
							width="150"
							label="ដកឈ្នួល"
							hide-spin-buttons
							prefix="$"
						/>
					</div>
				</div>
				<div class="d-flex flex-row align-center ga-1">
					<div>
						<v-text-field
							class="font-weight-bold text-accent"
							reverse
							readonly
							suffix="="
							:model-value="formatCurrency(submitData.totalLaborCost + submitData.totalAdditionalLaborCost)"
							width="150"
							label="ឈ្នួលសល់"
						/>
					</div>
					<div>
						<v-text-field
							reverse
							v-model="submitData.percentIncentive"
							width="150"
							:label="$t('percent')"
							type="number"
							hide-spin-buttons
							suffix="x"
							prefix="%"
							:rules="[
								v=> v >= 0 || $t('cannotSmallerThan') + '0',
								v=> !!v || $t('needToFill') ,
							]"
						/>
					</div>
				</div>
				<div class="d-flex flex-row align-center justify-space-between">
					<div>សរុប៖</div>
					<div>
						<v-text-field
							class="font-weight-bold text-primary"
							reverse
							width="150"
							:model-value="formatCurrency(totalIncentiveAmount, 'standard', 2)"
							readonly
							hide-details
						/>
					</div>
				</div>
			</div>
			<template #submit>
				<v-btn
					:loading
					append-icon="mdi-book-plus"
					variant="flat"
					:disabled="loading || !form"
					@click="submit"
				>Save
				</v-btn>
			</template>
		</UtilDialogCard>
	</v-form>
</template>

<style scoped>

</style>