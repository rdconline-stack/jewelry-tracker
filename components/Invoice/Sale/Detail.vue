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


const headers = [
	'ល.រ',
	'រូបភាព',
	'កូដ',
	'ទឹក',
	'ទម្ងន់',
	'អត្រា',
	'ឈ្នួល',
	'ក្រូម៉េ',
	'ដាំ',
	'សរុប'
]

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
				<div id="water-mark">
					<v-img
						max-width="120"
						max-height="120"
						src="/logo/RD-LOGO-TRANSPERANT-SMALL.png"
					/>
				</div>
				<!--<editor-fold desc="Header & Detail">-->
				<div class="d-flex flex-row justify-center">
					<h5 class="text-uppercase">Invoice</h5>
				</div>
				<div class="d-flex flex-row justify-space-between">
					<div class="d-flex flex-column">
						<div>អ្នកលក់៖ <span>{{ detail?.createdByProfile.fullName }}</span></div>
						<div
							class="d-none d-print-block"
							v-for="(tel,index) in config?.contacts"
						>
							<template v-if="index === 0">
								Tels:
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
					class="mt-2 w-100"
				>
					<thead>
					<tr>
						<th v-for="header in headers">{{ header }}</th>
					</tr>
					</thead>
					<tbody>
					<template
						v-for="(item, i) in detail.details"
					>
						<!--<editor-fold desc="Jewelry Item Detail">-->
						<tr
							id="break_page"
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
									v-if="item.avatarUrl"
									alt=""
									width="50"
									height="45"
									:src="useImageUrl(item.avatarUrl, 150, 150)"
								>
								<v-sheet
									v-else
									width="50"
									height="45"
								></v-sheet>
							</td>
							<td class="width-code">{{ item.jewelryCode }}</td>
							<td
								class="text-center"
							>
								<span class="d-print-none">{{ item.materialCode }}-</span>{{ item.netLevel }}%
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
							<tr class="border-bottom">
								<td
									:colspan="headers.length"
									class="text-end pa-0 ma-0"
								>
									<div class="d-flex flex-column align-end pa-0">
										<v-list
											class="ma-1 pa-0 width-stone bg-transparent"
											density="compact"
											lines="one"

										>
											<template v-for="stone in item.stones">
												<v-list-item
													id="break_page"
													class="ma-0 pa-0 bg-transparent"
												>
													<template #prepend>
														<div class="d-flex flex-row align-center ga-2 mr-2">
															<v-icon icon="mdi-circle-small"/>
															<v-sheet
																width="25"
															>
																<img
																	v-if="stone.avatarUrl"
																	width="25"
																	height="25"
																	:src="useImageUrl(stone.avatarUrl, 100, 100)"
																/>
															</v-sheet>
														</div>
													</template>
													<template #title>
														<div class="d-flex flex-row ga-2">
															<b class="text-uppercase">{{ stone.typeName }}</b>
															<div>
																<span>ខ្នាត៖</span>
																<span>{{ stone.length }}mm</span>
																<span v-if="stone.width > 0 && stone.width !== stone.length">
																	x{{ stone.width }}
																</span>
																<span v-if="stone.depth > 0">
																	x{{ stone.depth }}
																</span>
															</div>
														</div>
													</template>
													<template #subtitle>
														<div class="d-flex flex-row text-black">
															{{ stone.code }},
															{{ stone.color }},
															{{ stone.shapeName }}
														</div>
													</template>
													<template #append>
														<div
															class="d-flex flex-row ga-1 align-content-end justify-end ml-5"
														>
															<div class="width-quantity">
																{{ formatNum(stone.quantity) }}
																<span>{{ stone.unit }}</span>
															</div>
															<div class="text-center">x</div>
															<div class="width-price">
																{{ formatCurrency(stone.price, 'standard', 1) }}
															</div>
															<div>=</div>
															<div class="width-total">
																{{ formatCurrency(stone.total, 'standard', 1) }}
															</div>
														</div>
													</template>
												</v-list-item>
											</template>
										</v-list>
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
				<div id="break_page">
					<div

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
					<div
						class="d-flex flex-row justify-space-between mt-2"
					>
						<template
							v-for="(payment, index) in config.paymentMethods"
							:key="index"
						>
							<div class="d-flex flex-row align-center">
								<div
									class="d-print-block d-none"
								>
									<img
										:width="payment.avatarSize"
										:height="payment.avatarSize"
										:src="useImageUrl(payment.avatarUrl, 150, 150)"
									/>
								</div>
								<div
									class=" d-flex flex-column justify-space-between fill-height pa-3"
								>
									<div
										class="d-none d-print-block"
										v-for="text in payment.texts"
									>{{ text }}
									</div>
								</div>
							</div>
						</template>
					</div>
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
@page {
	size: A5;
}

div, th, td {
	font-size: 13px;
}

@media print {
	@page {
		size: A5;
	}


	v-sheet {
		background-color: transparent;
	}

	th {
		padding: 3px;
	}

	div, td {
		padding: 0;
		font-size: 9px;
	}

	th {
		font-size: 10px;
	}

	thead {
		page-break-inside: unset;
	}


	.border-bottom {
		border-bottom: 1px solid gray;
	}

	.width-quantity {
		width: 40px;
	}

	.width-price {
		width: 40px;
	}

	.width-total {
		width: 45px;
	}

	.width-stone {
		width: 340px;
	}

	.font-stone {
		font-size: 8px;
	}

	.width-code {
		min-width: 90px;
	}

	#break_page {
		page-break-inside: avoid;
	}
}

@media screen {
	.width-quantity {
		width: 50px;
	}

	.width-price {
		width: 60px;
	}

	.border-bottom {
		border-bottom: 1px solid gray;
	}

	.width-total {
		width: 60px;
	}

	.width-stone {
		width: 500px;
	}

	.width-code {
		min-width: 80px;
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