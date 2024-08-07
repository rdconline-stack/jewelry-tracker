<script setup lang="ts">
import type {CartItem, Invoice} from "~/types/pos";
import {useToNumber} from "@vueuse/core";

const prop = defineProps<{
	invoice: Invoice;
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void;
}>();
const categoryMap = useState<any>('categoryMapInventoryProduct')
const finalSubmitData = ref<Invoice>({
	status: prop.invoice.status,
	customerId: prop.invoice.customerId,
	details: prop.invoice.details,
	description: prop.invoice.description,
});
const loading = ref(false);
const totalCarted = computed(() => {
	let total: number = 0
	if (prop.invoice.details && prop.invoice.details.length > 0) {
		prop.invoice.details.forEach((e: CartItem) => {
			total += (
				useToNumber(e.weight).value
				* useToNumber(e.netLevel || 0).value / 100
				* useToNumber(e.materialRate || 0).value / 1000
			) + useToNumber(e.laborCost || 0).value
		})
		
	}
	return {
		total,
	}
});
const submit = () => {
	loading.value = true;
	setTimeout(()=>{
		loading.value = false;
	})
}
const calculateWeightPrice = (netLevel: number, materialRate: number, weight: number) => {
	return (
		useToNumber(weight).value
		* useToNumber(netLevel).value / 100
		* useToNumber(materialRate).value / 1000)
}
const totalEachItem = (netLevel: number, materialRate: number, weight: number, laborCost: number) => {
	const weightPrice =
		useToNumber(weight).value
		* useToNumber(netLevel).value / 100
		* useToNumber(materialRate).value / 1000;
	if (laborCost) {
		return weightPrice + useToNumber(laborCost).value
	}
	return weightPrice
}

const print = () => {
	printElement('invoice')
}
</script>

<template>
	<v-card max-width="800" min-width="700">
		<v-card-title class="text-body-2 bg-indigo d-flex flex-row ga-2 align-center">
			<v-icon icon="mdi-eye-circle"/>
			<span>{{ $t('previewInvoice') }}</span>
		</v-card-title>
		<v-card-text class="pa-2">
			<v-sheet
				border
				class="border-dashed pa-2"
				rounded
			>
				<div id="invoice" class="text-body-2">
					<div class="text-center">Invoice</div>
					<div class="d-flex flex-row justify-space-between">
						<v-sheet width="200">
							Hello
						</v-sheet>
						<v-sheet width="200">
							<div>Hello</div>
							<div>Hello</div>
						</v-sheet>
					</div>
					<table class="w-100">
						<tr>
							<th width="10">Nº</th>
							<th>ពត៏មានគ្រឿង</th>
							<th>ចំនួន</th>
							<th>ទម្ងន់គ្រឿងជាលី(L)</th>
							<th>ទឹក</th>
							<th>អត្រា</th>
							<th>តម្លៃទម្ងន់</th>
							<th>ឈ្នួល</th>
							<th>សរុប</th>
						</tr>
						<tr v-for="(detail, index) in finalSubmitData.details">
							<td class="text-center">{{index+1}}.</td>
							<td class="text-caption">
								<div class="d-flex flex-row flex-row-reverse ga-2 px-2">
									<UtilImage
										v-if="detail.avatarUrl"
										:src="detail.avatarUrl"
										:border="false"
										:height="60"
										:width="60"
									/>
									<div class="flex-fill">
										<strong v-if="detail.categoryId">{{
											categoryMap[detail.categoryId].title
										}}</strong>
										<div>{{ detail.title }}</div>
									</div>
								</div>
							</td>
							<td class="text-center">{{detail.quantity}}</td>
							<td class="text-center">{{detail.weight}}</td>
							<td class="text-center">{{detail.netLevel}}%</td>
							<td class="text-center">{{detail.materialRate}}</td>
							<td class="text-center">
								<div v-if="detail.netLevel && detail.materialRate">
									${{
										useUtil()
											.numberFormatToFixed(
                                                calculateWeightPrice(detail.netLevel, detail.materialRate, detail.weight)
												, 0
											)
									}}
								</div>
							</td>
							<td class="text-center">${{detail.laborCost}}</td>
							<td class="text-center">
								<div class="font-weight-bold" v-if="detail.netLevel && detail.materialRate">
									${{
										useUtil()
											.numberFormatToFixed(
												totalEachItem(detail.netLevel, detail.materialRate, detail.weight, detail.laborCost || 0)
												, 0
											)
									}}
								</div>
							</td>
						</tr>
					</table>
					<v-sheet height="5"></v-sheet>
					<v-row dense no-gutters>
						<v-col offset="8" cols="4">
							<table align="right">
								<tr>
									<th class="px-2">សរុប៖</th>
									<th height="30" width="100" >
										${{useUtil().numberFormatToFixed(totalCarted.total, 0)}}
									</th>
								</tr>
								<tr>
									<th class="px-2">ចុះតម្លៃ៖</th>
									<th height="30"></th>
								</tr>
								<tr>
									<th>ប្រាក់កក់៖</th>
									<th height="30"></th>
								</tr>
								<tr>
									<th>ប្រាក់ខ្វះ៖</th>
									<th height="30"></th>
								</tr>
							</table>
						</v-col>
					</v-row>
				</div>
			</v-sheet>
		</v-card-text>
<!--		<v-card-text>-->
<!--			{{ invoice }}-->
<!--		</v-card-text>-->
		<v-divider />
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer />
			<v-btn
				:loading
				variant="flat"
				color="indigo"
				:text="$t('submit')"
				@click="submit"
			/>
		</v-card-actions>
	</v-card>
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