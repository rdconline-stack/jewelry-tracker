<script
	setup
	lang="ts"
>

type Items = {
	avatarUrl: string | null,
	type: string | null,
	size: string | null,
	quantity?: number | null,
	weight?: number | null,
	unit: string | null,
	price: number,
	total: number
}

const isEdit = ref<boolean>(true)
const items = ref<Items[]>([])
const submitData = ref<any>({
	saleBy: null,
	invoiceNumber: null,
	date: null,
	customer: null,
	phone: null,
	debit: null
})
const getTotal = computed(() => {
	const total = items.value.map(item => item.total).reduce((a, b) => a + b, 0);
	submitData.value.debit = total;
	return formatCurrency(total, "standard", 0)
})

const selectedItems = ref<Items>({
	avatarUrl: null,
	type: null,
	size: null,
	quantity: 0,
	weight: 0,
	unit: 'p',
	price: 0,
	total: 0,
})
const dialog = ref(false);
const totalSelectedItem = computed(() => {
	if (selectedItems.value.unit === 'p' && selectedItems.value.quantity) {
		return selectedItems.value.quantity * selectedItems.value.price;
	}
	if (selectedItems.value.unit === 'ct' && selectedItems.value.weight) {
		return selectedItems.value.weight * selectedItems.value.price;
	}
	return 0;
})
const addItem = () => {
	selectedItems.value.total = totalSelectedItem.value;
	items.value.push({...selectedItems.value})
	dialog.value = false
}
const print = () => {
	printElement('sampleInvoiceStone')
}
const state = ref<'edit' | 'created'>('edit')
const stoneTypes = useState('stoneTypes', () => {
	return []
});
const loading = ref(false);
const onSave = async () => {
	loading.value = true
	const res = await useSampleInvoice().create({
		type: 'stone',
		status: 'created',
		metadata: {
			...submitData.value,
		},
		items: items.value
	})
	if (res) {
		loading.value = false
		state.value = 'created'
	}
}
onMounted(() => {
	useStone().list()
})
</script>

<template>
	<div class="d-flex flex-row justify-center pa-2">
		<v-card min-width="850">
			<v-card-text class="pa-2 border border-dashed">
				<div id="sampleInvoiceStone">
					<div class="d-flex flex-column align-center  justify-center">
						<h4>Invoice</h4>
					</div>
					<div class="d-flex flex-row justify-space-between mb-2">
						<div class="d-flex flex-column  ga-1">
							<div class="d-flex flex-row align-center  ga-1">
								អ្នកលក់:
								<b v-if="!isEdit">{{ submitData.saleBy }}</b>
								<v-text-field
									v-if="isEdit"
									density="compact"
									width="140"
									hide-details
									label="អ្នកលក់"
									v-model="submitData.saleBy"
								></v-text-field>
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
							:class="isEdit ? 'ga-2' : ''"
						>
							<div class="d-flex flex-row align-center ga-2">No:
								<b v-if="!isEdit">{{ submitData.invoiceNumber }}</b>
								<v-text-field
									v-if="isEdit"
									density="compact"
									width="170"
									hide-details
									label="លេខបុង"
									v-model="submitData.invoiceNumber"
								></v-text-field>
							</div>
							<div>
								<b v-if="!isEdit">{{ submitData.date }}</b>
								<v-text-field
									v-if="isEdit"
									width="190"
									hide-details
									density="compact"
									label="កាលបរិច្ឆេទ"
									v-model="submitData.date"
								></v-text-field>
							</div>
							<div>
								<b v-if="!isEdit">{{ submitData.customer }}</b>
								<v-text-field
									v-if="isEdit"
									density="compact"
									width="170"
									hide-details
									label="អតិថិជន"
									v-model="submitData.customer"
								></v-text-field>
							</div>
							<div class="d-flex flex-row align-center ga-2">លេខទូរស័ព្ទ:
								<b v-if="!isEdit">{{ submitData.phone }}</b>
								<v-text-field
									v-if="isEdit"
									density="compact"
									width="170"
									hide-details
									label="លេខទូរស័ព្ទ"
									v-model="submitData.phone"
								></v-text-field>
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
							v-for="(item, index) in items"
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
								
								<v-btn
									v-if="isEdit"
									variant="text"
									icon="mdi-close"
									@click="items.splice(index, 1)"
								></v-btn>
							</td>
						</tr>
						</tbody>
						<tfoot>
						<tr v-if="isEdit">
							<td
								colspan="10"
								class="text-center  "
								align="center"
							>
								<v-btn
									@click="dialog = true"
									variant="text"
									block
									color="indigo"
								>
									add item
								</v-btn>
							</td>
						</tr>
						</tfoot>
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
									{{ getTotal }}
								</th>
							</tr>
							<tr>
								<td style="width: 120px">នៅខ្វះ</td>
								<th
									class="text-end pr-2"
								>
									<span v-if="!isEdit">{{
											formatCurrency(submitData.debit)
										}}</span>
									<v-text-field
										width="80"
										density="compact"
										v-if="isEdit"
										v-model="submitData.debit"
										hide-details
									/>
								</th>
							</tr>
							</thead>
						</table>
					</div>
				</div>
			</v-card-text>
			<v-card-actions>
				<v-btn
					:variant="isEdit ? 'flat' : 'text'"
					:text="isEdit ? 'Done' : 'Edit'"
					:append-icon="isEdit ? 'mdi-check-circle' : 'mdi-note-edit-outline'"
					@click="isEdit = !isEdit"
				></v-btn>
				<v-spacer/>
				<v-btn
					v-if="state=='created'"
					:disabled="isEdit"
					text="Print"
					variant="outlined"
					append-icon="mdi-printer"
					@click="print"
				></v-btn>
				<v-btn
					v-if="state=='edit'"
					:disabled="isEdit || loading || items.length == 0"
					text="Save"
					variant="elevated"
					color="primary"
					:loading
					@click="onSave"
				></v-btn>
			
			</v-card-actions>
		</v-card>
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<v-card
			min-width="450"
			min-height="400"
		>
			<v-card-title class="text-body-2">បញ្ជូលពត៏មានគ្រឿង</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2 d-flex flex-column ga-2">
				<div class="d-flex flex-row justify-space-between align-center">
					<div>រូបភាព៖</div>
					<UtilViewUpload
						:crop="false"
						@uploaded="args => {
							selectedItems.avatarUrl = args
						}
						"
					/>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<div>ប្រភេទ៖</div>
					<div>
						<v-select
							width="200"
							hide-details
							hide-spin-buttons
							item-title="name"
							item-value="name"
							:items="stoneTypes"
							v-model="selectedItems.type"
						></v-select>
					</div>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<div>ទំហំ៖</div>
					<div>
						<v-text-field
							width="200"
							hide-spin-buttons
							hide-details
							v-model="selectedItems.size"
						></v-text-field>
					</div>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<div>ខ្នាត់លក់៖</div>
					<div>
						<v-btn-toggle
							v-model="selectedItems.unit"
							border
							mandatory
						>
							<v-btn value="p">គ្រាប់</v-btn>
							<v-btn value="ct">ការ៉ាត់</v-btn>
						</v-btn-toggle>
					</div>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<div>ទម្ងន់ឫចំនួន៖</div>
					<div>
						<v-text-field
							v-if="selectedItems.unit == 'ct'"
							width="200"
							hide-spin-buttons
							hide-details
							suffix="ct"
							label="ទម្ងន់"
							v-model="selectedItems.weight"
						></v-text-field>
						<v-text-field
							v-if="selectedItems.unit == 'p'"
							width="200"
							hide-spin-buttons
							hide-details
							label="ចំនួន"
							suffix="p"
							v-model="selectedItems.quantity"
						></v-text-field>
					</div>
				</div>
				<div class="d-flex flex-row justify-space-between align-center">
					<div>តម្លៃរាយ៖</div>
					<div>
						<v-text-field
							width="200"
							hide-spin-buttons
							hide-details
							prefix="$"
							:suffix="selectedItems.unit == 'p' ? '/p' : '/ct'"
							v-model="selectedItems.price"
						></v-text-field>
					</div>
				</div>
				
				<div class="d-flex flex-row justify-space-between align-center font-weight-bold">
					<div>សរុប៖</div>
					<div>
						<v-text-field
							readonly
							width="200"
							hide-spin-buttons
							hide-details
							prefix="$"
							:model-value="formatNum(totalSelectedItem)"
						></v-text-field>
					</div>
				</div>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<v-btn @click="dialog= false">បិទ</v-btn>
				<v-spacer/>
				<v-btn
					variant="flat"
					@click="addItem"
				>add
				</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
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