<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>();
const print = () => {
	switch (prop.item.type) {
		case 'jewelry':
			printElement('sampleInvoiceJewelry')
			break;
		case 'stone':
			printElement('sampleInvoiceStone')
			break;
	}
}
</script>

<template>
	<UtilDialogCard
		icon="clipboard-list"
		:title="item.metadata.invoiceNumber"
	>
		<v-sheet
			min-width="850"
			min-height="550"
			border
			rounded
			class="text-body-2 pa-1 border-dashed ma-1"
		>
			<div
				id="sampleInvoiceJewelry"
				v-if="item.type=='jewelry'"
			>
				<div class="d-flex flex-column align-center  justify-center">
					<h3>TTL</h3>
					<h4>Invoice</h4>
				</div>
				<div class="d-flex flex-row justify-space-between">
					<div class="d-flex flex-column  ga-1">
						<div class="d-flex flex-row align-center  ga-1">
							អ្នកលក់:
							<b>{{ item.metadata.saleBy }}</b>
						</div>
						<div>
							<pre>Tels: (+855) 085 5555 58</pre>
							<div class="text-end">
								<pre>(+855) 016 66 77 86</pre>
							</div>
							<div class="text-end">
								<pre>(+855) 070 90 57 77</pre>
							</div>
						</div>
					</div>
					<div
						class="d-flex flex-column align-end "
					>
						<div class="d-flex flex-row align-center ga-2">No:
							<b>{{ item.metadata.invoiceNumber }}</b>
						</div>
						<div>
							<b>{{ item.metadata.date }}</b>
						</div>
						<div>
							<b>{{ item.metadata.customer }}</b>
						</div>
						<div class="d-flex flex-row align-center ga-2">លេខទូរស័ព្ទ:
							<b>{{ item.metadata.phone }}</b>
						</div>
					</div>
				</div>
				<h6>ផ្នែកមាស</h6>
				<table
					class="table table-bordered table-font"
					style="width: 100%;"
				>
					<thead>
					<tr>
						<th style="width: 20px">ល.រ</th>
						<th>រូបភាព</th>
						<th>ទឹក</th>
						<th>ទម្ងន់</th>
						<th>អត្រា</th>
						<th>ឈ្នួល</th>
						<th>ក្រូម៉េ</th>
						<th>ដាំ</th>
						<th>សរុប</th>
					</tr>
					</thead>
					<tbody>
					<tr
						class="after-break"
						v-for="(item, index) in item.items"
					>
						<td style="width: 20px">{{ index + 1 }}.</td>
						<td
							align="center"
						>
							<img
								v-if="item.avatarUrl"
								v-bind:src="useImageUrl(item.avatarUrl, 50, 50)"
								width="50"
								height="50"
							>
							<v-sheet
								height="50"
								width="50"
								v-else
							></v-sheet>
						</td>
						<td class="text-center font-13">{{ item.netLevel }}%</td>
						<td class="text-center font-13">{{ formatNum(item.weight, 'standard', 0) }}</td>
						<td class="text-center font-13">{{ item.rate }}</td>
						<td class="text-center font-13">{{
								item.laborCost ? formatCurrency(item.laborCost) : 0
							}}
						</td>
						<td class="text-center font-13">{{
								item.chromeCost ? formatCurrency(item.chromeCost) : 0
							}}
						</td>
						<td class="text-center font-13">{{
								item.settingCost ? formatCurrency(item.settingCost) : 0
							}}
						</td>
						<td
							class="text-center font-weight-bold "
						>
							{{ formatCurrency(item.total, 'standard', 0) }}
						
						</td>
					</tr>
					</tbody>
				</table>
				<div class="d-flex flex-row justify-end mt-2">
					<table
						class="table-bordered table-font2"
						style="width: 200px"
					>
						<thead>
						<tr>
							<td style="width: 120px">សរុបដុល្លារ</td>
							<th
								class="text-end pr-2"
							>
								{{ formatCurrency(sumArray(item.items, 'total')) }}
							</th>
						</tr>
						<tr>
							<td style="width: 120px">នៅខ្វះ</td>
							<th
								class="text-end pr-2"
							>
								<span>{{ formatCurrency(item.metadata.debit) }}</span>
							</th>
						</tr>
						</thead>
					</table>
				</div>
			</div>
			<div
				id="sampleInvoiceStone"
				v-if="item.type=='stone'"
			>
				<div class="d-flex flex-column align-center  justify-center">
					<h4>Invoice</h4>
				</div>
				<div class="d-flex flex-row justify-space-between mb-2">
					<div class="d-flex flex-column  ga-1">
						<div class="d-flex flex-row align-center  ga-1">
							អ្នកលក់:
							<b>{{ item.metadata.saleBy }}</b>
						</div>
						<div>
							<pre>Tels: (+855) 085 5555 58</pre>
							<div class="text-end">
								<pre>(+855) 016 66 77 86</pre>
							</div>
							<div class="text-end">
								<pre>(+855) 070 90 57 77</pre>
							</div>
						</div>
					</div>
					<div
						class="d-flex flex-column align-end "
					>
						<div class="d-flex flex-row align-center ga-2">No:
							<b>{{ item.metadata.invoiceNumber }}</b>
						</div>
						<div>
							<b>{{ item.metadata.date }}</b>
						</div>
						<div>
							<b>{{ item.metadata.customer }}</b>
						</div>
						<div class="d-flex flex-row align-center ga-2">លេខទូរស័ព្ទ:
							<b>{{ item.metadata.phone }}</b>
						</div>
					</div>
				</div>
				<h6>ផ្នែកត្បូង</h6>
				<table
					class="table table-bordered table-font"
					style="width: 100%;"
				>
					<thead>
					<tr>
						<th style="width: 20px">ល.រ</th>
						<th>រូបភាព</th>
						<th>ប្រភេទ</th>
						<th>ទំហំ</th>
						<th>ចំនួន/ទម្ងន់</th>
						<th>ខ្នាត</th>
						<th>តម្លៃរាយ</th>
						<th>សរុប</th>
					</tr>
					</thead>
					<tbody>
					<tr
						class="after-break"
						v-for="(item, index) in item.items"
					>
						<td style="width: 20px">{{ index + 1 }}.</td>
						<td
							align="center"
						>
							<img
								v-if="item.avatarUrl"
								v-bind:src="useImageUrl(item.avatarUrl, 50, 50)"
								width="50"
								height="40"
							>
							<v-sheet
								height="50"
								width="50"
								v-else
							></v-sheet>
						</td>
						<td class="text-center font-13">{{ item.type }}</td>
						<td class="text-center font-13">{{ item.size }}</td>
						<td class="text-center font-13">
								<span v-if="item.quantity && item.unit == 'p'">{{
										formatNumber(item.quantity, 'standard', 0)
									}}</span>
							<span v-if="item.weight && item.unit == 'ct'">{{
									formatNumber(item.weight, 'standard', 2)
								}}</span>
						</td>
						<td class="text-center font-13">
							<span class="text-uppercase">{{ item.unit }}</span>
						</td>
						<td class="text-center font-13">{{ formatCurrency(item.price, 'standard', 1) }}</td>
						<td
							class="text-center font-weight-bold "
						>
							{{ formatCurrency(item.total, 'standard', 0) }}
						
						</td>
					</tr>
					</tbody>
				</table>
				<div class="d-flex flex-row justify-end mt-2">
					<table
						class="table-bordered table-font2"
						style="width: 200px"
					>
						<thead>
						<tr>
							<td style="width: 120px">សរុបដុល្លារ</td>
							<th
								class="text-end pr-2"
							>
								{{ formatCurrency(sumArray(item.items, 'total')) }}
							</th>
						</tr>
						<tr>
							<td style="width: 120px">នៅខ្វះ</td>
							<th
								class="text-end pr-2"
							>
									<span>{{
											formatCurrency(item.metadata.debit)
										}}</span>
							</th>
						</tr>
						</thead>
					</table>
				</div>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				text="print"
				append-icon="mdi-printer"
				@click="print"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>
table, th, td {
	@media print {
		font-size: 10px;
		
	}
}

div {
	@media print {
		font-size: 11px;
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

.table-bordered {
	border-collapse: collapse;
}

.table-bordered tr {
	border: 1px solid grey;
}

/*.table-bordered td {*/
/*    border: 1px solid grey;*/
/*}*/
.table-bordered th {
	border: 1px solid grey;
}

.table-bordered {
	@media print {
		
		border-collapse: collapse;
	}
}

.table-bordered tr {
	@media print {
		border: 1px solid grey;
	}
}

.table-bordered td {
	@media print {
		padding: 3px;
	}
	/*border: 1px solid grey;*/
}

.table-bordered th {
	@media print {
		padding: 3px;
		border: 1px solid grey;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>