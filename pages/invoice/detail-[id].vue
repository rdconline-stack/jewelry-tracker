<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import {GemStonePosPaymentForm, GemStonePosPrintCart} from "#components";

const invoiceId = computed<number>(() => Number(useRouter().currentRoute.value.params.id));

const {
	data: invoice,
	status,
	refresh
} = await useLazyAsyncData(`invoice-${invoiceId.value}`, () => useInvoiceCheck().findById(invoiceId.value), {
	watch: [invoiceId]
});
const isEdit = ref(false);
const dialog = ref(false);
const componentType = shallowRef();
const propAndEvent = shallowRef({
	prop: {},
	event: {}
})

const addPayment = () => {
	componentType.value = GemStonePosPaymentForm;
	propAndEvent.value = {
		prop: {
			item: invoice.value
		},
		event: {
			close: (event: any) => {
				if (event) {
					refresh()
				}
				dialog.value = false
			}
		}
	};
	dialog.value = true
}
const onPrint = () => {
	componentType.value = GemStonePosPrintCart;
	propAndEvent.value = {
		prop: {
			item: invoice.value
		},
		event: {
			close: () => {
				
				dialog.value = false
			}
		}
	};
	dialog.value = true
}
</script>

<template>
	<div
		class="pa-2 text-center"
		v-if="status=='pending'"
	>
		Loading data!
	</div>
	<div
		class="d-flex flex-row pa-1 ga-1 pr-1"
		v-if="status=='success' && invoice"
	>
		<v-sheet
			:height="$vuetify.display.height - 105"
			min-width="900"
			max-width="900"
			border
			rounded
			class=" d-flex flex-column justify-space-between text-body-2"
		>
			<v-sheet
				height="45"
				class="pa-1 font-weight-bold d-flex flex-row justify-space-between align-center"
			>
				<div class="pl-1">{{ $t('invoice') + $t('detail') }}</div>
				<v-btn
					v-if="!isEdit"
					variant="text"
					icon="mdi-invoice-edit"
					size="small"
					@click="isEdit = !isEdit"
				/>
				<v-btn
					class="my-1"
					rounded
					v-if="isEdit"
					variant="flat"
					size="small"
					text="cancel"
					@click="isEdit = !isEdit"
				/>
			</v-sheet>
			<v-divider></v-divider>
			<div class="d-flex flex-row justify-space-between">
				<div class="pa-2 d-flex flex-column ga-1">
					<div class="d-flex flex-row">
						<div>{{ $t('createdBy') }}:</div>
						<b>{{ invoice.createdByProfile.firstname }} {{ invoice.createdByProfile.lastname }}</b>
					</div>
					<div class="d-flex flex-row">
						<div>{{ $t('createdAt') }}:</div>
						<b>{{ useDateFormat(invoice.createdAt, 'DD/MM/YYYY hh:mm A').value }}</b>
					</div>
				</div>
				<div class="pa-2 d-flex flex-column ga-1 align-end">
					<div class="d-flex flex-row">
						<div>No:</div>
						<div class="font-weight-bold text-indigo">{{ invoice.invoiceNumber }}</div>
					</div>
					<LogicCustomer
						:id="invoice.customerId"
						#default="{customerName, group, phone}"
					>
						<div class="d-flex flex-row">
							<div>{{ $t('customer') }}:</div>
							<b>{{ group }} - {{ customerName }}</b>
						</div>
						<div
							class="d-flex flex-row"
						>
							<div>{{ $t('phoneNumber') }}:</div>
							<span>{{ phone }}</span>
						</div>
					</LogicCustomer>
				</div>
			</div>
			<GemStonePosPreviewAndEdit
				v-model:edited="isEdit"
				v-model:invoice="invoice"
			/>
			<v-spacer/>
			<v-divider/>
			<div class="d-flex flex-row justify-space-between pa-2">
				<v-spacer/>
				<UtilBtnSubmit
					v-if="!isEdit"
					text="print"
					append-icon="mdi-printer"
					@click="onPrint"
				/>
				<UtilBtnSubmit
					color="warning"
					v-if="isEdit"
					text="update"
				/>
			</div>
		</v-sheet>
		<div class="flex-fill bg-indigo-lighten-5">
			<GemStonePosPaymentById v-model:payments="invoice.payments">
				<template #add>
					<v-btn
						text="add payment"
						color="success"
						@click="addPayment"
					></v-btn>
				</template>
			</GemStonePosPaymentById>
		</div>
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentType"
			v-bind="propAndEvent.prop"
			v-on="propAndEvent.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>