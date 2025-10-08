<script
	setup
	lang="ts"
>
const customerId = defineModel<number>({
	default: null
})
const loading = ref(false);
const paymentRemaining = ref<any>()
const fetchData = async () => {
	loading.value = true;
	const data = await usePOS().customerRemainPayment(customerId.value)
	if (data) {
		paymentRemaining.value = data[0];
	}
	loading.value = false;
}
watchEffect(() => {
	if (customerId.value) fetchData()
})
</script>

<template>
	<v-card
		v-if="customerId"
		min-width="200"
		class="d-flex flex-column text-body-2 justify-center ga-1 pa-1"
	>
		<template v-if="loading">
			<div class="ma-auto">
				<v-progress-circular indeterminate/>
			</div>
		</template>
		<template v-else-if="paymentRemaining">
			<div class="d-flex flex-row">
				<div>សរុប៖</div>
				<v-spacer/>
				<div>{{ formatCurrency(paymentRemaining?.remainPayment) }}</div>
			</div>
			<div class="d-flex flex-row">
				<div>រង់ចាំ៖</div>
				<v-spacer/>
				<div class="font-weight-bold">{{ formatCurrency(paymentRemaining?.totalPendingPayment) }}</div>
			</div>
			<v-divider color="primary"/>
			<div class="d-flex flex-row">
				<div>ជាក់ស្តែង៖</div>
				<v-spacer/>
				<div class="font-weight-bold text-error">{{
						formatCurrency(paymentRemaining?.remainPayment - paymentRemaining?.totalPendingPayment) }}
				</div>
			</div>
		</template>
	</v-card>

</template>

<style scoped>

</style>