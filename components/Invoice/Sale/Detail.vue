<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	invoice: any;
	variant?: 'print' | 'select' | 'default'
	isSelected?: boolean;
}>(), {
	isSelected: false,
	variant: 'default'
});
const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'select', item: any): void;
}>()
const loading = ref(false);
const detail = ref<any>();
const additionalLaborCost = ref<number>(0);
const fetchDetail = async () => {
	loading.value = true;
	try {
		const response = await useSale().invoiceDetail(prop.invoice.invoiceNumber);
		if (response)
			detail.value = response;
		console.log(response);
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}


}
const print = () => {
	printElement('invoiceSale')
}
const totalRowPrice = (item: any) => {
	const weightPrice = Number((item.weight * item.netLevel / 100) * (item.materialAskRate / 1000))
	return weightPrice + Number(item.laborCost + item.chromeCost + item.settingCost)
};
const onSelected = (invalid: boolean) => {
	const addit = Number(additionalLaborCost.value);
	const obj = {
		...detail.value,
		additionalLaborCost: addit
	};

	if (!invalid) {
		emit('select', obj);
	}
};
const totalRemain = computed(() => {

	const minusValue = Number(detail.value.labourDiscount);
	return 0
})

onMounted(() => {
	useStone().list(true)
	fetchDetail();
})
</script>

<template>
	<UtilDialogCard
		:title="invoice.invoiceNumber"
		icon="invoice-import"
		@close="emit('close')"
	>
		<UtilLoading
			width="800"
			height="700"
			v-if="loading"
		/>
		<v-sheet
			v-else
			border
			rounded
			width="800"
			height="700"
			class="overflow-y-auto pa-2 text-body-2"
		>
			<div
				id="invoiceSale"
				v-if="detail"
				class="override-print-font-size"
			>
				<!--<editor-fold desc="Header & Detail">-->
				<div class="d-flex flex-row justify-center">
					<h4>Invoice</h4>
				</div>
				<div class="d-flex flex-row justify-space-between override-print-font-size">
					<div class="d-flex flex-column">
						<div>អ្នកលក់៖ <span>{{ detail?.createdByProfile.fullName }}</span></div>
						<div class="d-none d-print-block">Tels: <span>(+855) 085 5555 58</span></div>
						<div class="d-none d-print-block">(+855) 016 66 77 86</div>
						<div class="d-none d-print-block">(+855) 070 90 57 77</div>
					</div>
					<div class="d-flex flex-column align-end">
						<div>No: <span class="font-weight-bold">{{ detail?.invoiceNumber }}</span></div>
						<div>កាលបរិច្ឆេទ: <span>{{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm A') }}</span>
						</div>
						<LogicCustomer
							:id="detail?.customerId"
							#default="{group, customerName,phone}"
						>
							<div>អតិថិជន:
								<span class="font-weight-bold">{{ group }}-{{ customerName }}</span>
							</div>
							<div>លេខទូរស័ព្ទ: <span>{{ phone }}</span></div>
						</LogicCustomer>
					</div>
				</div>
				<!--</editor-fold>-->
				<table
					class="mt-2"
					width="100%"
				>
					<thead>
					<tr>
						<th>ល.រ</th>
						<th>រូបភាព</th>
						<th>កូដ</th>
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
					<template
						v-for="(item, i) in detail.details"
					>
						<tr
							class="border-bottom"
							:class="{'text-decoration-line-through':item.isCancelled}"
						>
							<td
								width="20px"
								class="text-center"
							>{{ i + 1 }}.
							</td>
							<td class="text-center pt-1">
								<img
									alt=""
									width="50"
									height="45"
									:src="useImageUrl(item.avatarUrl, 220, 220)"
								>
							</td>
							<td>{{ item.jewelryCode }}</td>
							<td
								class="text-center print-fix-width"
							><span class="d-print-none">{{ item.materialCode }}-</span>{{ item.netLevel }}%
							</td>
							<td class="text-center print-fix-width">{{ formatNum(item.weight) }}</td>
							<td class="text-center print-fix-width">{{ formatNum(item.materialAskRate) }}</td>
							<td class="text-center print-fix-width">{{ formatCurrency(item.laborCost) }}</td>
							<td class="text-center print-fix-width">{{ formatCurrency(item.chromeCost) }}</td>
							<td class="text-center print-fix-width">{{ formatCurrency(item.settingCost) }}</td>
							<td class="text-end pr-2">{{ formatCurrency(totalRowPrice(item)) }}</td>
						</tr>
						<tr
							class="border-bottom"
							v-if="item.stones && item.stones.length > 0"
						>
							<td colspan="10">
								<ul>
									<li v-for="stone in item.stones">
										<div class="d-flex flex-row align-center ga-1 justify-end py-1 pl-4">
											<v-icon icon="mdi-circle-small"/>

											<img
												v-if="stone.avatarUrl"
												alt=""
												width="35"
												height="35"
												:src="useImageUrl(stone.avatarUrl, 220, 220)"
											>
											<v-sheet
												v-else
												width="35"
											></v-sheet>
											<v-sheet
												min-width="380"
											>
												{{ stone.code }}
												<span> {{ stone.typeName }}</span>
												<v-avatar
													size="15"
													:image="useImageUrl(stone.shapeAvatarUrl, 20,20)"
												/>
												<span class="text-capitalize">({{ stone.shapeName }} {{
														stone.color
													}})</span>
												ខ្នាត:
												<span v-if="stone.length > 0">{{ stone.length }}mm</span>
												<span v-if="stone.width > 0 && stone.length !== stone.width">x{{
														stone.width
													}}</span>
												<v-sheet
													v-if="stone.dept > 0"
												>x{{ stone.dept }}
												</v-sheet>

											</v-sheet>
											<v-sheet
												width="70"
												class="text-end"
											> {{ stone.quantity }} {{ stone.unit }} x
											</v-sheet>
											<v-sheet
												width="60"
												class="pl-1"
											>
												{{ formatCurrency(stone.price, 'standard', 1) }}
											</v-sheet>
											=
											<v-sheet
												width="80"
												class="pr-1 text-end"
											> {{ formatCurrency(stone.price * stone.quantity, 'standard', 2) }}
											</v-sheet>
										</div>
									</li>
								</ul>
							</td>
						</tr>
					</template>
					</tbody>
					<tfoot class="d-print-none">
					<tr class="font-weight-bold">
						<td
							class="pl-1 py-2"
							colspan="4"
						>សរុប៖
						</td>
						<td
							class="text-center py-2"
						>
						</td>
						<td>

						</td>
						<td class="text-center">{{ formatCurrency(detail.amount?.laborCost) }}</td>
						<td class="text-center">{{ formatCurrency(detail.amount?.chromeCost) }}</td>
						<td class="text-center">{{ formatCurrency(detail.amount?.settingCost) }}</td>
					</tr>
					</tfoot>
				</table>
				<div
					id="break_page"
					class="d-flex flex-row justify-space-evenly pt-2 override-print-font-size"
				>
					<v-spacer/>
					<div class="font-weight-bold">អ្នកលក់/Seller</div>
					<v-spacer/>
					<div class="font-weight-bold">អ្នកទិញ/Buyer</div>
					<v-spacer/>
					<div class="text-end">
						<table width="200px">
							<thead>
							<tr class="font-weight-medium">
								<th
									width="100px"
									class="text-end pr-1 font-weight-medium"
								>សរុបដុល្លារ
								</th>
								<th
									width="100px"
									class="text-end pr-1"
								>{{ formatCurrency(detail.amount.totalPayment) }}
								</th>
							</tr>
							<tr class="font-weight-medium">
								<th
									width="100px"
									class="text-end pr-1 font-weight-medium"
								>ចុះតម្លៃ
								</th>
								<th
									width="100px"
									class="text-end pr-1"
								>{{ formatCurrency(detail?.laborCostDiscount) }}
								</th>
							</tr>
							<tr class="font-weight-medium">
								<th
									width="100px"
									class="text-end pr-1 font-weight-medium"
								>ប្រាក់កក់
								</th>
								<th
									width="100px"
									class="text-end pr-1"
								>{{ formatCurrency(detail?.bookingAmount) }}
								</th>
							</tr>
							<tr class="font-weight-medium">
								<th
									width="100px"
									class="text-end pr-1 font-weight-medium"
								>នៅខ្វះ
								</th>
								<th
									width="100px"
									class="text-end pr-1"
								>{{ formatCurrency(detail?.remainPayment) }}
								</th>
							</tr>
							</thead>
						</table>
						<div
							class="d-print-none pt-3"
							v-if="variant === 'select'"
						>
							<v-text-field
								:disabled="isSelected"
								autofocus
								reverse
								max-width="200"
								type="number"
								hide-spin-buttons
								color="primary"
								active
								label="បំរែបំរួលឈ្នូល"
								suffix="$"
								v-model="additionalLaborCost"
								@focus="$event.target.select()"
								@keydown.enter="onSelected(loading || isSelected)"
							/>
						</div>
					</div>
				</div>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				v-if="variant==='print'"
				variant="flat"
				color="primary"
				append-icon="$printer"
				:disabled="loading"
				@click="print"
			>Print
			</v-btn>
			<template v-if="variant === 'select' && isSelected">
				<v-alert
					variant="tonal"
					max-width="170"
					color="error"
					density="compact"
					class="text-caption"
					close-icon="mdi-printer"
				>
					<div class="d-flex flex-row justify-space-between">
						<span>មិនអាចចូលបញ្ជីបាន</span>
						<v-spacer/>
						<v-icon
							end
							icon="mdi-alert-circle-outline"
						/>
					</div>
				</v-alert>
			</template>
			<v-btn
				v-if="variant==='select'"
				variant="flat"
				text="select"
				:disabled="loading || isSelected"
				append-icon="mdi-loupe"
				@click="onSelected(loading || isSelected)"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>
.override-print-font-size {
	@media print {
		font-size: 13px;

	}
}

th {
	padding: 3px;
	text-align: center;
}

table, th {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 13px;
	}
}

thead {
	@media print {
		page-break-inside: unset;
	}
}

td {
	padding: 1px 1px 0 0;
}

.print-fix-width {
	@media print {
		width: 38px;
	}
}

.border-bottom {
	border-bottom: 1px solid grey;
	border-collapse: collapse;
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