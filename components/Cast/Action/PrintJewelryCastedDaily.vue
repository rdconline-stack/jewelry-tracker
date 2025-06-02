<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	castDate: any;
	summary: any;
	items: any[]
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();

const indexItems = computed(() => prop.items.map((item: any, index) => {
	return {
		...item,
		globalIndex: index + 1,
	}
}));
const arrayEntryNumber = computed(() => [...new Set(prop.items.map((item: any) => item.entryNumber))])


const onPrint = () => {
	printElement('castedByDayPrint');
}
</script>

<template>
	<v-card
		min-width="900"
	>
		<v-divider/>
		<v-sheet
			class="pa-2 overflow-y-auto"
			height="800"
		>
			<div id="castedByDayPrint">
				<div class="text-body-2">
					<h4 class="text-capitalize text-center mb-2">
						បញ្ជីគ្រឿងចាក់ពុម្ភប្រចាំថ្ងៃ ({{ useDateFormat(castDate, 'ddd DD/MM/YYYY').value }})
					</h4>
					<!--					<div class="w-100 mb-2 d-print-none">-->
					<!--						<CastActionPieCast :summary/>-->
					<!--					</div>-->
					<table class="w-100 mb-2">
						<thead>
						<tr>
							<th>ចំនួនពុម្ភ</th>
							<th>ចំនួនគ្រឿង</th>
							<th>គ្រឿងខ្វះ</th>
							<th>ចាក់ខូច</th>
							<th>ទម្ងន់ប្រើប្រាស់</th>
							<th>ដើមកាត់</th>
							<th>គ្រឿង</th>
							<th>បាត់</th>
							<th>កំទេច</th>
							<th>ជាក់ស្តែងកំទេច</th>
						</tr>
						</thead>
						<tbody>
						<tr>
							<td class="text-center font-weight-bold">
								{{ summary.totalEntryCount }}
							</td>
							<td class="text-center font-weight-bold">
								{{ summary.totalJewelryCount }}
							</td>
							<td class="text-center">{{ summary.totalJewelryComplementCount }}</td>
							<td class="text-center text-error">{{ summary.totalJewelryBroken }}</td>
							<td class="text-center">{{ formatNumber(summary.weightActual) }}</td>
							<td class="text-center">{{ formatNumber(summary.weightRoot) }}</td>
							<td class="text-center text-indigo font-weight-bold">
								{{ formatNumber(summary.weightJewelry) }}
							</td>
							<td class="text-center text-error font-weight-bold">
								{{ formatNumber(summary.castWeightDebris) }}
							</td>
							<td class="text-center text-error font-weight-bold">
								{{ formatNumber(summary.castWeightTotalLoss) }}
							</td>
						</tr>
						</tbody>
					</table>
					<!--<editor-fold desc="Detail">-->
					<table class="w-100 rounded">
						<thead>
						<tr>
							<th>Nº</th>
							<th>លេខពុម្ភ</th>
							<th>រូបភាព</th>
							<th>ពត៏មានគ្រឿង</th>
							<th>អតិថិជន</th>
							<th>ទឹក</th>
							<th>ទម្ងន់កាត់</th>
							<th>បញ្ចប់</th>
						</tr>
						</thead>
						<tbody>
						<template
							v-for="entry in arrayEntryNumber"
						>
							<tr
								v-for="(item, index) in indexItems.filter((it: any) => it.entryNumber === entry)"
								:key="index"
								:class="item.status== 'broken' ? 'bg-red-lighten-5' : ''"
							>
								<td
									width="20"
									class="text-center pa-1 "
								>{{ item.globalIndex }}
								</td>
								<td
									class="bg-white"
									v-if="index === 0"
									:rowspan="indexItems.filter((it: any) => it.entryNumber === entry).length"
								>
									<div class="d-flex flex-column fill-height align-center justify-center">
										<div
											class="font-weight-bold text-indigo pa-2 rounded "
										>{{ item.remark }}
										</div>
										<div
											class="text-caption"
											v-if="item.remark==0"
										>ពុម្ភដៃ
										</div>
									</div>
								</td>
								<td
									width="65"
								>
									<v-img
										v-if="item.avatarUrl"
										:width="50"
										:height="30"
										:src="useImageUrl(item.avatarUrl, 200, 0)"
									/>
									<v-sheet
										height="45"
										v-else
									>
									
									</v-sheet>
								</td>
								<td>
									<div class="d-flex flex-row justify-center">
										<div class="flex-fill d-flex flex-column align-start justify-start">
											<strong>{{ item.jewelryCode }}</strong>
											<div>
												<!--													<div>លេខបញ្ជី៖{{ item.orderNumber }}</div>-->
												<span v-if="item.grade || item.size">កម្រិត៖ </span>
												<b v-if="item.grade">{{ item.grade }}</b>
												<b v-if="item.size">-{{ item.size }}</b>
											</div>
											<div class="d-flex flex-row ga-2 ">{{ item.entryNumber }}</div>
										</div>
									</div>
								
								</td>
								<td>
									<LogicCustomer
										:id="item?.customerId"
										#="{ group, customerName }"
									>
										<b>{{ group }}-{{ customerName }}</b>
									</LogicCustomer>
									<div
										v-if="item.deadline"
									
									>{{ $t('deadline') }}:
										<span
											:class="[
														useUtil().calculateDuration(new Date(), new Date(item.deadline)).days <= 0 ?
															'text-decoration-underline' : ''
												]"
										>
												{{ useDateFormat(new Date(item.deadline), 'DD/MM/YYYY').value }}
											</span>
									</div>
								</td>
								<td
									align="center"
									class="text-center"
								>
									<strong>{{ item.materialCode }}-{{ item.netLevel }}% </strong>
								</td>
								<td
									width="50"
									align="center"
								>
									<span
										class="font-weight-bold"
										v-if="item.status== 'cut' || item.status=='broken'"
										:class="item.status == 'broken' ? 'text-error': 'text-indigo'"
									>{{ formatNumber(item.weightResult) }}</span>
									<div v-if="item.status == 'broken'">ខូច</div>
								</td>
								<td width="50">
								</td>
							</tr>
						</template>
						</tbody>
					</table>
					<div
						class="d-none d-print-block"
						style="position: fixed; bottom: 0; left: 0; padding-top: 5px; font-size: 8px"
					>
						{{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A').value }} (Printed)
					</div>
					<div
						class="d-none d-print-block"
						style="position: fixed; bottom: 0; right: 0; padding-top: 5px; font-size: 8px"
					>
						ថ្ងៃចាក់៖ {{ useDateFormat(castDate, 'DD/MM/YYYY').value }}
					</div>
				</div>
			</div>
		</v-sheet>
		<v-divider/>
		<v-card-actions>
			<v-btn
				text="close"
				@click="emit('close')"
			/>
			<v-spacer/>
			<v-btn
				variant="flat"
				text="print"
				append-icon="mdi-printer"
				@click="onPrint"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>
table,
th,
td {
	border: 1px solid grey;
	border-collapse: collapse;
	
	@media print {
		font-size: 9px;
		
	}
}

th,
td {
	padding-left: 3px;
	padding-top: 3px;
	padding-bottom: 3px;
}

tr {
	@media print {
		page-break-before: avoid;
	}
}

</style>