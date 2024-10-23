<script
	setup
	lang="ts"
>

import {useDateFormat} from "@vueuse/core";

defineProps<{
	summary: any;
	details: any[];
}>();
const headers = ref(['ល.រ', 'រូបភាព', 'កូដ', 'ប្រើប្រាស់', 'កំទេច', 'បាត់', 'បញ្ចប់/ផ្គុំ'])

const print = () => {
	printElement('castPaperClosed')
}

</script >

<template >
	<slot :print="print"></slot >
	<v-sheet
		width="700"
		class="pa-1 ma-2 border-dashed text-body-2 d-none "
		rounded
		border
	>
		<div id="castPaperClosed">
			<div class="d-flex flex-row justify-space-between">
				<div class="d-flex flex-column ga-1">
					<div >Nº៖ &nbsp;<b >{{ summary.entryNumber }}</b >
						<span > (ថ្ងៃចាក់៖{{
								useDateFormat(summary.progressUpdatedAt, 'DD/MM/YY hh:mm A').value
								}})</span >
					</div >
					<!--					<div>បង្កើ់តដោយ៖-->
					<!--						<span>-->
					<!--&lt;!&ndash;							{{ summary?.createdByProfile.firstname }} {{ summary?.createdByProfile.lastname }}&ndash;&gt;-->
					<!--						</span>-->
					<!--					</div>-->
				</div >
				<div class="text-center">
					លេខពុម្ភ៖ &nbsp;
					<b class="text-indigo-darken-4">{{ summary.remark }}</b >
					&nbsp;({{ summary.materialCode }}-{{ summary.netLevel }}%)
				</div >
			</div >
			<div class="mb-1">
				<div class="py-1 font-weight-bold">ដំណើរការណ៍ចាក់ពុម្ភ៖</div >
				<!--<editor-fold desc="ពេលចាក">-->
				<table class="w-100">
					<tr >
						<th >ជាក់ស្តែង</th >
						<th >រួចរាល់</th >
						<th >កំទេច</th >
						<th >សម្អាត</th >
						<th >ក្រឡុក</th >
						<th >ដើម</th >
						<th >គ្រឿង</th >
						<th >គ្រឿងប្រើប្រាស់</th >
					</tr >
					<tr >
						<td
							width="60"
							class="text-center font-12"
						>{{ summary.weightActual }}
						</td >
						<td
							width="60"
							class="text-center font-12"
						>{{ summary.weightResult }}
						</td >
						<td
							align="center"
							width="35"
						>{{ summary.weightDebris }}
						</td >
						<td
							width="50"
							class="text-center font-12"
						>{{ summary.weightClean }}
						</td >
						<td
							width="50"
							class="text-center font-12"
						>{{ summary.weightShake }}
						</td >
						<td
							align="center"
							class="text-center font-12"
						>{{ summary.weightRoot }}
						</td >
						<td align="center">
							{{ summary.weightJewelry }}
						</td >
						<td
							width="80"
							align="center"
							class="text-center font-12"
						>
							{{ summary.weightJewelryCut }}
						</td >
					</tr >
					<tr >
						<td
							height="20"
							class="text-center"
						>
							តុល្យភាព
						</td >
						<td class="text-center ">
							<div class="d-flex justify-center">
								<CastUtilCheckBalance
									v-if="summary.weightResult && summary.weightActual"
									:value-a="summary.weightResultLoss"
									:value-b="0"
								/>
							</div >
						</td >
						<td ></td >
						<td class="text-center">
							<div class="d-flex justify-center">
								<CastUtilCheckBalance
									v-if="summary.weightClean && summary.weightResult"
									:value-a="summary.weightResult"
									:value-b="summary.weightClean + summary.weightDebris"
								/>
							</div >
						</td >
						<td class="text-center">
							<div class="d-flex justify-center">
								<CastUtilCheckBalance
									v-if="summary.weightShake && summary.weightClean"
									:value-a="summary.weightClean"
									:value-b="summary.weightShake"
								/>
							</div >
						</td >
						<td
							align="center"
							colspan="2"
						>
							<div class="d-flex justify-center">
								<CastUtilCheckBalance
									:value-a="summary.weightShake"
									:value-b="summary.weightRoot + summary.weightJewelry"
								/>
							</div >
						</td >
						<td align="center">
							<div class="d-flex justify-center">
								<CastUtilCheckBalance
									:value-a="summary.castWeightCutBalance"
									:value-b="0"
								/>
							</div >
						</td >
					</tr >
				</table >
				<!--</editor-fold>-->
			</div >
			<div >
				<div class="py-1 font-weight-bold">ដំណើរការគ្រឿងប្រើប្រាស់៖</div >
				<table class="w-100 text-caption">
					<tr >
						<th v-for="header in headers">{{ header }}</th >
					</tr >
					<tr
						id="break_page"
						v-for="(detail, index) in details"
					>
						<td
							class="text-center "
							width="20"
						>{{ index + 1 }}.
						</td >
						
						<td
							align="center"
							class="pa-0 pt-1"
						>
							<img
								:src="useImageUrl(detail.avatarUrl, 200, '')"
								:width="85"
								:height="65"
							/>
						
						</td >
						<td >
							<div class="d-flex flex-column align-start justify-start">
								<div class="font-weight-bold">{{ detail.jewelryCode }}</div >
								<div class="d-flex flex-row justify-space-between align-center">
									ទំហំ៖
									{{ detail.grade }} - {{ detail.size }}
									<v-spacer />
									<span
										class="text-error ml-2"
										v-if="detail.parentCode"
									>(គ្រឿងខ្វះ)</span >
								</div >
								<LogicCustomer
									:id="detail.customerId"
									#="{group, customerName}"
								>
									<div >{{ group }} - {{ customerName }}</div >
								</LogicCustomer >
								<div class="text-end font-weight-normal text-error font-11">
									{{ useDateFormat(detail.deadline, 'DD/MM/YYYY').value }}
								</div >
							</div >
						</td >
						<td
							width="50"
							align="center"
							class="font-weight-bold"
						>
							<div
								v-if="detail.status === 'broken'"
								class="text-red"
							>{{ $t(detail.status) }}
							</div >
							{{ detail.weightResult }}
						</td >
						<td align="center">
							{{ Math.abs(detail.weightRemainingMaterialAudit) }}
						</td >
						<td align="center">
							<div v-if="detail.weightLoss < 0">លើស</div >
							{{ Math.abs(detail.weightLoss) }}
						</td >
						<td
							align="center"
							class="font-weight-bold"
							width="50"
						>
							{{ detail.lastJewelryUpdatedWeight }}
							<span v-if="detail.productionStep === 'MERGED'">
								{{ detail.weightResult }}
							</span >
						</td >
					</tr >
				</table >
			</div >
			
			<div
				class="mt-1"
				id="break_page"
			>
				<div class="py-1 font-weight-bold">សរុប៖</div >
				<table class="w-100">
					<tr >
						<th >យកទៅចាក់</th >
						<th >ទទូលចាក់</th >
						<th >ដើម</th >
						<th >គ្រឿងប្រើប្រាស់</th >
						<th >បាត់ចាក់ពុម្ភ</th >
						<th >បាត់ជាង</th >
						<th >បាត់សរុប</th >
					</tr >
					<tr >
						<td align="center">
							{{ summary.weightActual }}
						</td >
						<td align="center">
							{{ formatNumber(summary.weightResult) }}
						</td >
						<td
							align="center"
							width="60"
						>
							{{ formatNumber(summary.weightRoot) }}
						</td >
						<td
							align="center"
							width="70"
						>
							{{ formatNumber(summary.weightJewelryCut) }}
						</td >
						<td
							align="center"
							width="70"
							class="text-error"
						>
							{{ formatNumber(summary.castWeightLoss) }}
						</td >
						<td
							class="text-error"
							align="center"
							width="70"
						>
							{{ formatNumber(summary.entryWeightLoss) }}
						</td >
						<td
							class="text-error font-weight-bold"
							align="center"
							width="70"
						>
							{{ formatNumber(summary.totalWeightLoss) }}
						</td >
					</tr >
				</table >
			</div >
			
			<div
				class="d-none d-print-block"
				style="position: fixed; bottom: 0; left: 0; padding-top: 5px"
			>
				x {{ details?.length }} គ្រឿង
			</div >
			<div
				class="text-center d-none d-print-block"
				style="position: fixed; bottom: 0; right: 0"
			>
				លេខពុម្ភ៖ &nbsp;
				<b class="text-indigo-darken-4">{{ summary.remark }}</b >
				&nbsp;({{ summary.materialCode }}-{{ summary.netLevel }}%)
			</div >
		</div >
	</v-sheet >

</template >

<style scoped>
table, th, td {
	border: 1px solid grey;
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

.font-12 {
	@media print {
		font-size: 12px;
	}
}

.font-11 {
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

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style >