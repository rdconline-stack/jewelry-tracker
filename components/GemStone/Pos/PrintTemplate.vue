<script
	setup
	lang="ts"
>

import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	id: number;
}>();
const invoiceId = computed(() => prop.id);

const {
	data,
	status,
	refresh
} = await useLazyAsyncData<any>('invoiceFindById', () => useInvoiceCheck().findById(invoiceId.value), {
	watch: [invoiceId]
});
const print = () => {
	printElement('gemStoneInvoice')
};

</script>

<template>
	<div
		v-if="status == 'pending'"
		class="text-center pa-3"
	>Loading data!
	</div>
	<div
		id="gemStoneInvoice"
		v-if="status == 'success' && data"
	>
		<div class="text-center font-weight-bold text-body-2 py-2">Invoice</div>
		<div class="d-flex flex-row justify-space-between text-body-2 ga-2 align-center">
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
			<tr v-for="(item, index) in data.items">
				<td
					width="25"
					class="text-center"
				>{{ index + 1 }}
				</td>
				<td>
					{{ item.metadata?.code }}
				</td>
				<td>
					{{ item.description }}
				</td>
				<td>
					{{ item.metadata?.unit }}
				</td>
				<td class="text-center">${{ formatNumber(item.unitPrice) }}</td>
				<td class="text-center">{{ item.quantity }}</td>
				<td class="text-end pr-1"><span v-if="item.totalPrice < 0">-</span> ${{
						formatNumber(Math.abs(item.totalPrice))
					}}
				</td>
				<!--							<td width="50">{{ item.code }}</td>-->
				<!--							<td>{{ stoneMap[item.typeId].name }}</td>-->
				<!--							<td>{{ item.length }} <span v-if="!shapeMapById[item.shapeId].isWidthEqual">x{{-->
				<!--									item.width-->
				<!--								}}</span></td>-->
				<!--							<td>{{ item.color }} ,{{ shapeMapById[item.shapeId].shapeName.toUpperCase() }}</td>-->
				<!--							<td-->
				<!--								class="text-center"-->
				<!--								width="50"-->
				<!--							>{{ item.priceAsWeightSell ? 'ការ៉ាត' : 'គ្រាប់' }}-->
				<!--							</td>-->
				<!--							<td-->
				<!--								class="text-end pr-1"-->
				<!--								width="50"-->
				<!--							>-->
				<!--								${{ item.priceAsWeightSell }}-->
				<!--								{{ item.priceAsQuantitySell }}-->
				<!--							</td>-->
				<!--							<td-->
				<!--								class="text-center"-->
				<!--								width="50"-->
				<!--							>-->
				<!--								{{ item.weightSell }}-->
				<!--								{{ item.quantitySell }}-->
				<!--							</td>-->
				<!--							<td-->
				<!--								width="60"-->
				<!--								class="text-end pr-1"-->
				<!--							>-->
				<!--								${{ formatNumber(item.totalPrice, 'standard', 2) }}-->
				<!--							</td>-->
				<!--						-->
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
					<th class="text-end pr-2">
						<div>${{ formatNumber(data.totalAmount, 'standard', 2) }}</div>
					
					</th>
				</tr>
				<tr>
					<th width="120">{{ $t('prepaid') }}</th>
					<th class="text-end pr-1">

						<span>
									${{ formatNumber(data.paidAmount, 'standard', 2) }}
								</span>
					</th>
				</tr>
				<tr>
					<th width="120">{{ $t('stillBalance') }}</th>
					<th class="text-end pr-1">
						<div>
							${{
								formatNumber(data.remainAmount, 'standard', 2)
							}}
						</div>
					</th>
				</tr>
			</table>
		</div>
	</div>
	<slot :print="print"></slot>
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