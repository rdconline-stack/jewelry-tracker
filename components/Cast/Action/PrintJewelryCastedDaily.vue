<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

defineProps<{
	castDate: any;
	summary: any;
	items: any[]
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>()
const onPrint = () => {
	printElement('castedByDayPrint');
}
</script>

<template>
	<v-card
		min-width="900"
		min-height="800"
	>
		<v-card-title class="d-flex flex-row justify-space-between align-center pa-2">
			<h5>Print</h5>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<div id="castedByDayPrint">
				<div class="text-body-2">
					<h5 class="text-capitalize text-center mb-2">
						បញ្ជីគ្រឿងចាក់ពុម្ភប្រចាំថ្ងៃ
					</h5>
					<table class="w-100 mb-2">
						<tr>
							<th>ថ្ងៃចាក់</th>
							<th>ចំនួនពុម្ភ</th>
							<th>ចំនួនគ្រឿង</th>
							<th>គ្រឿងខ្វះ</th>
							<th>ចាក់ខូច</th>
							<th>ទម្ងន់ប្រើប្រាស់</th>
							<th>ដើមកាត់</th>
							<th>គ្រឿង</th>
							<th>បាត់ក្រឡុក</th>
							<th>បាត់កំទេច</th>
							<th>បាត់កាត់ដើម</th>
						</tr>
						<tr>
							<td class="text-center font-weight-bold">
								{{ useDateFormat(castDate, 'DD/MM/YYYY').value }}
							</td>
							<td class="text-center font-weight-bold">
								{{ summary.total }}
							</td>
							<td class="text-center font-weight-bold">
								{{ summary.total }}
							</td>
							<td class="text-center">{{ summary.complement }}</td>
							<td class="text-center text-error">{{ summary.broken }}</td>
							<td class="text-center">{{ formatNumber(12331) }}</td>
							<td class="text-center">{{ formatNumber(9500) }}</td>
							<td class="text-center text-indigo font-weight-bold">{{ formatNumber(5855) }}</td>
							<td class="text-center text-error font-weight-bold">{{ formatNumber(25) }}</td>
							<td class="text-center text-error font-weight-bold">{{ formatNumber(125) }}</td>
							<td class="text-center text-error font-weight-bold">{{ formatNumber(2) }}</td>
						</tr>
					</table>
					<!--<editor-fold desc="Detail">-->
					<table class="w-100 rounded">
						<tr>
							<th>Nº</th>
							<th>ស្ថានភាព</th>
							<th>រូបភាព</th>
							<th>ពត៏មានគ្រឿង</th>
							<th>អតិថិជន</th>
							<th>ទឹក</th>
							<th>ទម្ងន់កាត់</th>
							<th>បញ្ចប់</th>
						</tr>
						<template
							v-for="(item, index) in items"
							:key="index"
						>
							
							<tr :class="item.status== 'broken' ? 'bg-red-lighten-5' : ''">
								<td
									width="20"
									class="text-center pa-1"
								>{{ index + 1 }}
								</td>
								<td
									width="20"
									class="text-center text-error"
								>{{ item.status == 'broken' ? 'ខូច' : '' }}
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
											<div class="d-flex flex-row ga-2 ">{{ item.entryNumber }}
												<div
													class="bg-indigo px-1 rounded text-white"
												>{{ item.remark }}
												</div>
												<div v-if="item.remark==0">ពុម្ភដៃ</div>
											</div>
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
									width="40"
									align="center"
								>
								</td>
								<td width="40">
								</td>
							</tr>
						</template>
					</table>
					<div
						class="d-none d-print-block"
						style="position: fixed; bottom: 0; left: 0; padding-top: 5px; font-size: 8px"
					>
						{{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A').value }} (Printed)
					</div>
					<div
						class="text-center d-none d-print-block"
						style="position: fixed; bottom: 0; right: 0"
					>
					</div>
				</div>
			</div>
		</v-card-text>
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
		font-size: 8px;
		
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
		page-break-inside: avoid;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>