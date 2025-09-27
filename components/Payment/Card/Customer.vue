<script
	setup
	lang="ts"
>
import {InvoiceSaleDetail} from "#components";

const prop = defineProps<{
	item: any
}>();
const status = ref(prop.item.paymentStatus);
const paymentStatusMap = computed(() => {
	type PaymentStatus = {
		title: string,
		value: string,
		icon: string,
		color: string,
	}
	let map: Record<string, PaymentStatus> = {};
	const statues: Array<PaymentStatus> = [
		{
			title: 'មានបញ្ហា',
			value: 'critical',
			icon: 'mdi-alert-remove-outline',
			color: 'error'
		},
		{
			title: 'ព្រមាន',
			icon: 'mdi-alert-outline',
			value: 'warning',
			color: 'accent'
		},
		{
			title: 'ធម្មតា',
			icon: '',
			value: 'normal',
			color: ''
		}
	]
	statues.forEach(st => {
		map[st.value] = st;
	})
	return {map, statues};
});
const invoices = computed(() => Array.from(prop.item.invoices).sort((a: any, b: any) => new Date(a?.createdAt).getTime() - new Date(b?.createdAt).getTime()));
const update = async () => {
	const res = await useCustomer().updatePaymentStatus({
		customerId: prop.item.customerId,
		paymentStatus: status.value
	});
	if (!res) {
		status.value = prop.item.paymentStatus;
	}
}
const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
})
const invoiceValue = defineModel({
	default: null
})
const invoiceDetail = (item: any) => {
	component.value = InvoiceSaleDetail;
	bind.value = {
		prop: {
			invoice: item,
			variant: 'default'
		},
		event: {
			close: () => {
				dialog.value = false;
			}
		}
	}
	if (item) dialog.value = true;
}
</script>

<template>
	<v-card
		border
		width="370"
		rounded
	>
		<LogicCustomer
			:id="item.customerId"
			#="{customerName}"
		>
			<div
				class="d-flex flex-row justify-space-between pa-2 pl-3"
			>
				<div class="d-flex flex-column ga-1 align-start">
					<b class="text-body-1 font-weight-bold">{{ customerName }}</b>
					<div class="d-flex flex-row text-body-2 align-center justify-space-between">
						<pre>{{ $t('total') }}:</pre>
						<div class="pl-2 font-weight-bold text-primary">{{ formatCurrency(item.remainPayment) }}
						</div>
					</div>
					<div class="d-flex flex-row text-body-2 align-center justify-space-between">
						<pre>{{ $t('pendingPayment') }} <v-icon
							size="small"
							icon="mdi-clock"
						/>:</pre>
						<div class="pl-2">{{ formatCurrency(item.totalPendingPayment) }}</div>
					</div>
					<div class="d-flex flex-row text-body-2 justify-space-between align-center">
						<pre>{{ $t('debit') + $t('exactly') }}:</pre>
						<div class="pl-2 text-error font-weight-bold text-body-1">{{
								formatCurrency(item.remainPayment - item.totalPendingPayment)
							}}
						</div>
					</div>
				</div>
				<div>
					<v-select
						:readonly="!useMenu().checkKey('menu_payment:customer_status')"
						variant="solo"
						reverse
						hide-details
						hide-spin-buttons
						width="140"
						chips
						item-value="value"
						density="compact"
						menu-icon=""
						hide-selected
						:items="paymentStatusMap.statues"
						v-model="status"
						@update:model-value="update"
					>
						<template #chip="{props, item}">
							<v-chip
								v-bind="props"
								:color="item.raw.color"
								:append-icon="item.raw.icon"
								:text="item.title"
								:variant="item.value === 'normal' ? 'text' : 'elevated'"
							>
							</v-chip>
						</template>
						<template #item="{props, item}">
							<v-list-item v-bind="props">
								<template #title>
									<div class="text-body-2">{{ item.title }}</div>
								</template>
								<template #append>
									<v-avatar
										v-if="item.raw.icon"
										variant="tonal"
										:icon="item.raw.icon"
										:color="item.raw.color"
									></v-avatar>
								</template>
							</v-list-item>
						</template>
					</v-select>
				</div>
			</div>
		</LogicCustomer>
		<v-divider/>
		<v-list
			class="ma-0 pa-0"
			density="compact"
			mandatory
			v-model:selected="invoiceValue"
		>
			<v-list-item
				class="border-b"
				v-for="(invoice, index) in invoices"
				:value="invoice.invoiceNumber"
				@click="invoiceDetail(invoice)"
			>
				<template #prepend>
					<div class="font-weight-bold">{{ index + 1 }}.</div>
					<div>{{ invoice.invoiceNumber }}</div>
				</template>
				<template #append>
					<div class="d-flex flex-column align-end">
						<div class="text-primary text-body-2">{{ formatCurrency(invoice.remainPayment) }}</div>
						<div class="text-caption d-flex flex-row ga-1">
							<span> {{ $t('waitingToAccept') }}:</span>
							<v-sheet
								class="text-accent font-weight-bold text-body-2 text-end"
								min-width="60"
							>{{
									formatCurrency(invoice.pendingPayment)
								}}
							</v-sheet>
						</div>
					</div>
				</template>
			</v-list-item>
		</v-list>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>