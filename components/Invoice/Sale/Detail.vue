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
}>();
const config = computed(() => {
	if (!detail.value) return;
	return {
		logo: '/logo/RD-LOGO-TRANSPERANT-SMALL.png',
		...detail.value?.config[0].metaData.printTemplate
	}
})
const loading = ref(false);
const detail = ref<any>();
const additionalLaborCost = ref<number>(0);
const fetchDetail = async () => {
	loading.value = true;
	try {
		const response = await useSale().invoiceDetail(prop.invoice.invoiceNumber);
		if (response)
			detail.value = response;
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
			<v-sheet
				v-if="detail"
				id="invoiceSale"
			>
				<div class="invoice-content">
					<div id="water-mark">
						<v-img
							max-width="120"
							max-height="120"
							src="/logo/RD-LOGO-TRANSPERANT-SMALL.png"
						>
						</v-img>
					</div>
					<!--<editor-fold desc="Header & Detail">-->
					<div class="d-flex flex-row justify-center">
						<h5 class="text-uppercase">Invoice</h5>
					</div>
					<div class="d-flex flex-row justify-space-between override-print-font-size">
						<div class="d-flex flex-column">
							<div>អ្នកលក់៖ <span>{{ detail?.createdByProfile.fullName }}</span></div>
							<div
								class="d-none d-print-block"
								v-for="(tel,index) in config?.contacts"
							>
								<template v-if="index === 0">Tels:
								</template>
								<span>{{ tel }}</span></div>
						</div>
						<div class="d-flex flex-column align-end">
							<div>No: <span class="font-weight-bold">
							<span
								class="pr-1 text-h6 text-accent d-print-none"
								v-if="detail.custom"
							>*</span>{{ detail?.invoiceNumber }}</span>
							</div>
							<div>កាលបរិច្ឆេទ: <span>{{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm A') }}</span>
							</div>
							<LogicCustomer
								:id="detail?.customerId"
								#default="{group, customerName,phone, foundCustomer}"
							>
								<div>អតិថិជន:
									<span class="font-weight-bold">{{ group }}-{{ customerName }}</span>
								</div>
								<div>លេខទូរស័ព្ទ: <span>{{ phone }}</span></div>
								<div>អស័យដ្ឋាន: <span>{{ foundCustomer.address }}</span></div>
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
							<!--<editor-fold desc="Jewelry Item Detail">-->
							<tr
								:class="{'text-decoration-line-through':item.isCancelled}"
							>
								<td
									width="20px"
									class="text-center"
								>{{ i + 1 }}.
								</td>
								<td class="text-center">
									<img
										alt=""
										width="50"
										height="45"
										:src="useImageUrl(item.avatarUrl, 100, 100, 180)"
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
							<!--						</editor-fold>-->
							<template
								v-if="item.stones && item.stones.length > 0"
							>

								<tr
									v-for="(stone, i) in item.stones"
									:class="i == item.stones.length - 1 ? 'border-bottom':''"
								>
									<td
										colspan="10"
									>
										<!--region AvatarUrl-->
										<div class="d-flex flex-row align-center justify-end">
											<v-spacer/>
											<v-sheet
												width="30"
												height="30"
											>
												<img
													v-if="stone.avatarUrl"
													alt=""
													width="30"
													height="30"
													:src="useImageUrl(stone.avatarUrl, 150, 150, 150)"
												>
											</v-sheet>
											<!--endregion-->
											<v-sheet
												class="stone-override-print-font-size "
											>
																		<span class="text-uppercase stone-override-print-font-size">
																			{{
																				`${stone.code}( ${stone.shapeName} ) ${stone.color}`
																			}}
																		</span>

											</v-sheet>
											<v-spacer/>
											<v-sheet class="text-start">
												ខ្នាត:
												<span
													v-if="stone.length > 0 || stone.width > 0 || stone.depth > 0"
													class="stone-override-print-font-size"
												>
																		    {{
														stone.length > 0 ? formatNum(stone.length, 'standard', 1) + 'mm' : ''
													}}
																		    {{
														stone.width > 0 && stone.width !== stone.length ? ' x' + formatNum(stone.width, 'standard', 1) : ''
													}}
																		    {{
														stone.depth > 0 ? ' x' + formatNum(stone.depth, 'standard', 1) : ''
													}}
						                                                </span>
											</v-sheet>
											<v-spacer/>
											<v-sheet
												width="40"
												class="text-end stone-override-print-font-size"
											> {{ stone.quantity }} {{ stone.unit }}
											</v-sheet>
											x
											<v-sheet
												width="30"
												class="pl-1 text-end stone-override-print-font-size"
											>
												{{ formatCurrency(stone.price, 'standard', 1) }}
											</v-sheet>
											=
											<v-sheet
												width="40"
												class="pr-1 text-end stone-override-print-font-size"
											> {{ formatCurrency(stone.price * stone.quantity, 'standard', 1) }}
											</v-sheet>
										</div>
									</td>
								</tr>
							</template>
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
						class=" d-flex flex-row justify-space-evenly pt-2 override-print-font-size"
					>
						<v-spacer/>
						<div class="font-weight-bold">អ្នកលក់/Seller</div>
						<v-spacer/>
						<div class="font-weight-bold">អ្នកទិញ/Buyer</div>
						<v-spacer/>
						<div class="text-end">
							<table
								width="200px"
							>
								<thead>
								<tr
									class="font-weight-medium"
								>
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
				<div
					class="d-flex flex-row align-center position-fixed bottom-0 right-0 left-0"
				>
					<template
						v-for="(payment, index) in config.paymentMethods"
					>
						<v-sheet
							id="break_page"
							class="d-print-block d-none"
						>
							<img
								:width="payment.avatarSize"
								:height="payment.avatarSize"
								:src="useImageUrl(payment.avatarUrl, 100, 100, 180)"
							/>
						</v-sheet>
						<div
							class="fill-height d-flex flex-column justify-space-evenly"
						>
							<span
								v-for="text in payment.texts"
								class="override-print-font-size d-none d-print-block"
							>{{ text }}</span>
						</div>
						<v-spacer v-if="index==0"></v-spacer>
					</template>
				</div>
			</v-sheet>
		</v-sheet>
		<template #submit>
			<v-btn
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
@media print {
	@page {
		size: A5;
	}

	td {
		padding: 2px;
	}

	th {
		padding: 3px;
	}

	div, th, td {
		font-size: 9px;
	}

	tr {
		border-bottom: 1px solid gray;
	}

	thead {
		page-break-inside: unset;
	}

	tr {
		page-break-inside: unset;
	}

	#break_page {
		page-break-inside: avoid;
	}

	.invoice-content {
		max-height: 600px;
		overflow-y: auto;

	}

}


table, th {
	border: 1px solid grey;
	border-collapse: collapse;
}


#water-mark {
	opacity: 0.1;
	position: fixed;
	bottom: 0;
	right: 0;
	left: 0;
	top: 0;
	z-index: -1;
	display: flex;
	justify-content: center;
	align-items: center;
}


</style>