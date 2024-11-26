<script
	setup
	lang="ts"
>

import {useDateFormat} from "@vueuse/core";
import {UtilSelectCustomer} from "#components";

const prop = defineProps<{
	items: any[]
}>();

const stoneMap = useState<any>('stoneMap');
const shapeMapById = useState<any>('shapeMapById');

const total = computed(() => prop.items.reduce((acc, next) => acc + next.totalPrice, 0))

const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const discount = ref(0)

const submitData = ref({
	prefix: 'INV-',
	customerId: null,
	total: total.value,
	paidAmount: 0,
	items: [],
})
const onCustomer = () => {
	componentType.value = UtilSelectCustomer;
	eventAndProp.value = {
		event: {
			close: (event: any) => {
				if (event) {
					submitData.value.customerId = event.id
				}
				dialog.value = false
			}
		},
		prop: {}
	}
	dialog.value = true
};

const balance = computed(() => parseFloat(total.value) - (parseFloat(submitData.value.paidAmount) + parseFloat(discount.value)))

const isPreview = ref(true);

const loading = ref(false);
const responseObj = ref()
const submitInvoice = async () => {
	loading.value = true
	prop.items.forEach(item => {
		const weightRate = item.weight / item.quantity;
		if (item.weightSell) {
			submitData.value.items.push({
				description: `${stoneMap.value[item.typeId].name} ,${shapeMapById.value[item.shapeId].shapeName}, ${item.color} (${item.length}mm X ${item.width})`,
				quantity: item.weightSell,
				unitPrice: item.priceAsWeightSell,
				components: [
					{
						componentType: 'weight',
						description: 'weight stone ct',
						unitPrice: item.priceAsWeightSell,
						quantity: item.weightSell,
					},
				],
				details: [
					{
						description: '',
						stockId: item.id,
						sku: item.code,
						ski: 'STONE_WEIGHT_CT',
						quantity: item.weightSell,
						metadata: {}
					},
					{
						description: '',
						stockId: item.id,
						sku: item.code,
						ski: 'STONE_QUANTITY',
						quantity: Math.round(item.weightSell / weightRate),
						metadata: {}
					},
				]
			})
		} else if (item.quantitySell) {
			submitData.value.items.push({
				description: `${stoneMap.value[item.typeId].name} ,${shapeMapById.value[item.shapeId].shapeName}, ${item.color} (${item.length}mm X ${item.width})`,
				quantity: item.quantitySell,
				unitPrice: item.priceAsQuantitySell,
				components: [
					{
						componentType: 'quantity',
						description: 'quantity stone',
						unitPrice: item.priceAsQuantitySell,
						quantity: item.quantitySell,
					}
				],
				details: [
					{
						description: '',
						stockId: item.id,
						sku: item.code,
						ski: 'STONE_WEIGHT_CT',
						quantity: item.quantitySell * weightRate,
						metadata: {}
					},
					{
						description: '',
						stockId: item.id,
						sku: item.code,
						ski: 'STONE_QUANTITY',
						quantity: item.quantitySell,
						metadata: {}
					},
				]
			})
		}
	});
	if (discount.value > 0) {
		submitData.value.items.push({
			description: 'Discount',
			quantity: -1,
			unitPrice: discount.value,
		});
	}
	const res = await useInvoiceCheck().createInvoice(submitData.value);
	if (res) {
		responseObj.value = res;
		isPreview.value = false
	}
	submitData.value.items = []
	loading.value = false
}
const {
	data,
	status,
	refresh
} = await useLazyAsyncData('invoiceFindById', () => useInvoiceCheck().findById(responseObj.value.id), {
	watch: [responseObj]
})

const print = () => {
	printElement('stoneInvoice')
};

const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>()
</script>

<template>
	<v-card
		min-width="800"
		min-height="700"
	>
		<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">
			<template v-if="isPreview">
				<v-icon icon="mdi-card-search-outline"/>
				<span class="text-uppercase">{{ $t('preview') }}</span>
			</template>
			<template v-else>
				<v-icon
					icon="mdi-invoice-text-check"
					color="indigo"
				/>
				<span class="text-uppercase text-indigo">{{ $t('invoice') }}</span>
			</template>
		
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<div id="stoneInvoice">
				<div class="text-center font-weight-bold text-body-2 py-2">Invoice</div>
				<div class="d-flex flex-row justify-space-between text-body-2 ga-2 align-center">
					<template v-if="!isPreview && data">
						<div class="d-flex flex-column">
							<div>
								អ្នកលក់៖ <b>{{ data.createdByProfile.firstname }} {{
									data.createdByProfile.lastname
								}}</b>
							</div>
						</div>
						<div class="d-flex flex-column align-end">
							<div>
								No: <b class="text-uppercase">{{ data.invoiceNumber }}</b>
							</div>
							<div>
								កាលបរិច្ឆេទ: <b class="text-uppercase">
								{{
									useDateFormat(data.createdAt, 'DD/MM/YYYY hh:mm A').value
								}}</b>
							</div>
							<LogicCustomer
								:id="data.customerId"
								#default="{customerName, group, phone}"
							>
								<div>
									អតិថិជន:
									<b>{{ group }}-{{ customerName }}</b>
								</div>
								<div>
									លេខទូរស័ព្ទ:
									<b>{{ phone }}</b>
								</div>
							</LogicCustomer>
						</div>
					</template>
					<template v-if="isPreview">
						<div class="d-flex flex-column">
						
						</div>
						<v-spacer/>
						<v-btn
							v-if="submitData.customerId"
							variant="tonal"
							color="error"
							icon="mdi-close-box"
							@click="submitData.customerId=null"
						></v-btn>
						<div class="d-flex flex-column align-end">
							<v-hover #default="{isHovering, props}">
								<v-card
									@click="onCustomer"
									v-bind="props"
									width="220"
									border
									class="border-dashed d-flex flex-column align-center justify-center "
									:class="{'font-weight-bold': isHovering}"
									height="100"
								>
									<template v-if="!submitData.customerId">
										<div class="text-error">{{ $t('pick') + $t('customer') }}</div>
										<v-icon
											icon="mdi-account-remove-outline"
											color="error"
										/>
									</template>
									<template v-else>
										<LogicCustomer
											:id="submitData.customerId"
											#default="{customerName, group, phone}"
										>
											<div><b>{{ group }}</b> <span>-{{ customerName }}</span></div>
											<div>{{ phone }}</div>
										</LogicCustomer>
									</template>
								</v-card>
							</v-hover>
						
						</div>
					</template>
				</div>
				<table class="w-100 text-body-2 mt-2">
					<tr>
						<th>
							{{ $t('index') }}
						</th>
						<th>
							{{ $t('code') }}
						</th>
						<th>
							{{ $t('type') }}
						</th>
						<th>
							{{ $t('size') + '(mm)' }}
						</th>
						<th>
							{{ $t('description') }}
						</th>
						<th>
							{{ $t('unit') }}
						</th>
						<th>
							{{ $t('pricePerPiece') }}
						</th>
						<th>
							{{ $t('quantity') }}
						</th>
						<th>
							{{ $t('total') }}
						</th>
					</tr>
					<tr v-for="(item, index) in items">
						<td
							width="25"
							class="text-center"
						>{{ index + 1 }}
						</td>
						<td width="50">{{ item.code }}</td>
						<td>{{ stoneMap[item.typeId].name }}</td>
						<td>{{ item.length }} <span v-if="!shapeMapById[item.shapeId].isWidthEqual">x{{
								item.width
							}}</span></td>
						<td>{{ item.color }} ,{{ shapeMapById[item.shapeId].shapeName.toUpperCase() }}</td>
						<td
							class="text-center"
							width="50"
						>{{ item.priceAsWeightSell ? 'ការ៉ាត' : 'គ្រាប់' }}
						</td>
						<td
							class="text-end pr-1"
							width="50"
						>
							${{ item.priceAsWeightSell }}
							{{ item.priceAsQuantitySell }}
						</td>
						<td
							class="text-center"
							width="50"
						>
							{{ item.weightSell }}
							{{ item.quantitySell }}
						</td>
						<td
							width="60"
							class="text-end pr-1"
						>
							${{ formatNumber(item.totalPrice, 'standard', 2) }}
						</td>
					
					</tr>
				</table>
				
				<div class="d-flex flex-row justify-space-between text-body-2 pt-2">
					<div class="d-flex flex-row justify-space-evenly flex-fill">
						<div>អ្នកលក់/Seller</div>
						<div>អ្នកទិញ/Buyer</div>
					</div>
					
					<table class="w-33">
						<tr>
							<th>{{ $t('total') }}</th>
							<th class="text-end pr-2">${{ formatNumber(total, 'standard', 2) }}</th>
						</tr>
						<tr>
							<th width="120">{{ $t('discount') }}</th>
							<th
								class="text-end pr-1"
								width="120"
							>
								<v-text-field
									v-if="isPreview"
									type="number"
									suffix="$"
									density="compact"
									hide-spin-buttons
									hide-details
									@focusin="$event.target.select()"
									v-model="discount"
								/>
								<span v-else>${{ formatNumber(discount, 'standard', 2) }}</span>
							</th>
						</tr>
						<tr>
							<th width="120">{{ $t('prepaid') }}</th>
							<th class="text-end pr-1">
								<v-text-field
									v-if="isPreview"
									type="number"
									suffix="$"
									density="compact"
									hide-spin-buttons
									@focusin="$event.target.select()"
									hide-details
									v-model="submitData.paidAmount"
								/>
								<span v-else-if="!isPreview && data">
									${{ formatNumber(data.paidAmount, 'standard', 2) }}
								</span>
							</th>
						</tr>
						<tr>
							<th width="120">{{ $t('stillBalance') }}</th>
							<th class="text-end pr-1">
								${{ formatNumber(balance, 'standard', 2) }}
							</th>
						</tr>
					</table>
				</div>
			</div>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				v-if="isPreview"
				:loading
				:disabled="loading"
				@submit="submitInvoice"
			/>
			<v-btn
				v-else
				variant="tonal"
				append-icon="mdi-printer"
				text="print"
				@click="print"
			/>
		</v-card-actions>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>
table, th {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;
		
	}
}

td {
	border-bottom: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;
		
	}
}

div {
	@media print {
		font-size: 10px;
	}
}


th, td {
	padding-left: 3px;
	padding-top: 3px;
	padding-bottom: 3px;
}

tr {
	@media print {
		page-break-inside: avoid;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>