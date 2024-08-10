<script setup lang="ts">
import {POSFormSetItem, POSFormSubmitInvoice, POSUtilMaterialRate} from "#components";
import type {Product} from "~/types/inventory";
import type {CartItem, Invoice, MaterialRate} from "~/types/pos";
import {useToNumber} from "@vueuse/core";

const items = ref<CartItem[]>([]);
const customer = ref<any>()

const dialog = ref(false);
const laborColor = ref('purple-accent-4');
const materialRates =  useState<MaterialRate[]>('materialRateState');
const currentMaterialRate = ref<MaterialRate>();
const componentType = shallowRef();
const eventProp = shallowRef({
	event: {},
	prop: {}
});

const totalCarted = computed(() => {
	let weight: number = 0;
	let laborCost: number = 0;
	let weightPrice: number = 0;
	let total: number = 0
	if (items.value && items.value.length > 0) {
		items.value.forEach((e: CartItem) => {
			weight = weight + useToNumber(e.weight).value;
			laborCost = laborCost + useToNumber(e.laborCost || 0).value;
			weightPrice = weightPrice + (
				useToNumber(e.weight).value
				* useToNumber(e.netLevel || 0).value / 100
				* useToNumber(e.materialRate || 0).value / 1000
			);
			total += (
				useToNumber(e.weight).value
				* useToNumber(e.netLevel || 0).value / 100
				* useToNumber(e.materialRate || 0).value / 1000
			) + useToNumber(e.laborCost || 0).value
		})
		
	}
	return {
		weight,
		laborCost,
		weightPrice,
		total,
	}
});
const submitDataInvoice = ref<Invoice>({
	number: null,
	createdAt: null,
	createdBy: null,
	status: 'send',
	customerId: null,
	details: items.value,
	description: '',
	total: null
})
const selectedCustomer = (event: any) => {
	if (event) {
		customer.value = event
		submitDataInvoice.value.customerId = event.id
	}
}
const activeSelectedItem = (item: Product) => {
	if (materialRates.value && materialRates.value.length > 0) {
		currentMaterialRate.value = materialRates.value.find(m => m.materialCode === item.materialCode);
	}
	componentType.value = POSFormSetItem;
	eventProp.value = {
		prop: {
			item: item,
			currentMaterialRate: currentMaterialRate.value
		},
		event: {
			close: closeDialog,
			add: addItem
		}
	}
	dialog.value = true
};

const closeDialog = () => {
	dialog.value = false
}
const addItem = (cartItem: CartItem) => {
	items.value.push({...cartItem})
	dialog.value = false
}
const remove = (index: number) => {
	items.value.splice(index, 1);
}
const disabled = (selected: Product) => {
	if (items.value && items.value.length > 0) {
		return !!(
			items.value.find((item: CartItem) => (item.itemId === selected.itemId))
		);
	}
	return false
}

const submitInvoice = () => {
	submitDataInvoice.value.total = totalCarted.value.total;
	componentType.value = POSFormSubmitInvoice;
	eventProp.value = {
		prop: {
			invoice: submitDataInvoice.value
		},
		event: {
			close: closeDialog
		}
	}
	dialog.value = true
}

onMounted(async () => {
	await usePOS().materialRates();
})
</script>

<template>
	<div class="d-flex flex-row">
		<div class="flex-fill">
			<POSTableObtainable>
				<template #action="{item}">
					<v-btn
						:disabled="disabled(item)"
						rounded
						append-icon="mdi-note-plus-outline"
						:text="$t('pick')"
						@click="activeSelectedItem(item)"
					/>
				</template>
			</POSTableObtainable>
		</div>
		<v-sheet border min-width="900" max-width="1100">
			<POSTableCarted
				:items
				@remove="remove"
			>
				<div class="d-flex flex-row align-center pa-1 ga-2">
					<v-spacer/>
					<POSUtilMaterialRate #="{materials, active}">
						<v-chip variant="text" v-for="materialRate in materials" label>
							<b>{{ materialRate.materialCode }}</b>:
							<v-icon color="indigo" icon="mdi-arrow-up"/>
							<b class="text-indigo">{{ materialRate.ask }}</b>
							<v-chip
								size="x-small" class="font-weight-bold"
								:color="materialRate.askPercent < 0 ? 'red':'success'"
							>
								<template v-if="materialRate.askPercent > 0">+</template>
								{{ materialRate.askPercent }} %
							</v-chip>
							<v-icon color="red" icon="mdi-arrow-down"/>
							<b class="text-red">{{ materialRate.bid }}</b>
							<v-chip
								size="x-small" class="font-weight-bold"
								:color="materialRate.bidPercent < 0 ? 'red':'success'"
							>
								<template v-if="materialRate.bidPercent > 0">+</template>
								{{ materialRate.bidPercent }} %
							</v-chip>
						</v-chip>
						<v-btn
							append-icon="mdi-chart-line"
							class="font-weight-bold"
							variant="tonal"
							@click="active"
							:text="$t('changeRate')"
						/>
					</POSUtilMaterialRate>
				</div>
				<template #footer>
					<div class="pa-3 d-flex flex-row align-center">
						<strong>{{ $t('total') }}៖</strong>
						{{ $t('weight') }}៖ &nbsp;<v-chip color="indigo" label class="font-weight-bold">
						{{ useUtil().numberFormatToFixed(totalCarted.weight, 0) }}
					</v-chip>
						<v-spacer/>
						({{ $t('laborCost') }}៖ &nbsp;<strong :class="`text-${laborColor}`"> $
						{{ useUtil().numberFormatToFixed(totalCarted.laborCost, 0) }} </strong>
						<div class="px-2">+</div>
						{{ $t('weightPrice') }}៖ &nbsp;<strong class="text-indigo">$
						{{ useUtil().numberFormatToFixed(totalCarted.weightPrice, 0) }}</strong>) = &nbsp;
						<v-chip class="font-weight-bold">
							${{ useUtil().numberFormatToFixed(totalCarted.total, 0) }}
						</v-chip>
					</div>
				</template>
			</POSTableCarted>
			<v-sheet class="d-flex flex-row" height="93">
				<v-row dense no-gutters>
					<v-col cols="8" class="pa-1">
						<POSFormCustomer
							@close="selectedCustomer"
							#default="{customer, active}"
						
						>
							<v-card
								elevation="0"
								border
								class="border-dashed fill-height d-flex flex-row align-center justify-center ga-3"
								:class="submitDataInvoice.customerId ? 'text-success bg-transparatui': 'text-error'"
								@click="active"
							>
								<template v-if="!customer">
									<v-icon icon="mdi-alert-circle-outline"/>
									<div>
										{{ $t('customerNotPickYet') }}
									</div>
								</template>
								<template v-if="customer">
									<v-icon icon="mdi-check-decagram-outline"/>
									<div>
										<div><b>{{ customer.group }}</b>-{{ customer.name }}</div>
										<div class="text-body-2">{{ customer.phone }}</div>
									</div>
								</template>
							</v-card>
						</POSFormCustomer>
					</v-col>
					<v-col>
						<v-btn
							:disabled="!submitDataInvoice.customerId || items.length === 0"
							append-icon="mdi-clipboard-check-outline"
							block
							class="fill-height font-weight-bold"
							variant="tonal"
							@click="submitInvoice"
							:text="$t('invoiceOut')"
						></v-btn>
					</v-col>
				</v-row>
			</v-sheet>
		</v-sheet>
	</div>
	<v-dialog
		persistent
		v-model="dialog"
		width="auto"
		no-click-animation
	>
		<component
			:is="componentType"
			v-bind="eventProp.prop"
			v-on="eventProp.event"
		/>
	
	</v-dialog>
</template>

<style scoped>

</style>