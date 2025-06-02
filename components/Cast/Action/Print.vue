<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item: any;
	hideFooter?: boolean
}>(), {hideFooter: false})
const emit = defineEmits<{
	(e: 'close', item: any | null): void;
}>();
const loading = ref(false);
const details = ref<any[]>();
const fetchDetail = async () => {
	loading.value = true;
	const data = await useCast().listDetailById(prop.item.id);
	if (data) {
		details.value = data
		loading.value = false;
	}
	
}
const print = () => {
	printElement('castPaper')
}
onBeforeMount(async () => {
	await fetchDetail();
})
</script>

<template>
	<v-card>
		
		<div class="overflow-y-auto">
			<v-sheet
				width="700"
				class="pa-1 ma-2 border-dashed text-body-2 "
				rounded
				border
			>
				<div id="castPaper">
					<div class="d-flex flex-row justify-space-between pa-2">
						<div class="d-flex flex-column ga-1">
							<div>Nº៖ &nbsp;<b>{{ item.entryNumber }}</b>
								<span>({{ useDateFormat(item.createdAt, 'DD/MM/YY hh:mm A').value }})</span></div>
							<div>បង្កើ់តដោយ៖
								<span>{{ item?.createdByProfile.firstname }} {{
										item?.createdByProfile.lastname
									}}</span>
							</div>
						</div>
						<div class="text-center d-flex flex-column align-end">
							<div>
								លេខពុម្ភ៖ &nbsp;
								<b class="text-indigo-darken-4">{{ item.remark }}</b>
								&nbsp;({{ item.materialCode }}-{{ item.netLevel }}%)
							</div>
							<div>ទឹកជាក់ស្តែង៖.............</div>
						</div>
					</div>
					<div>
						<table class="w-100">
							<thead>
							<tr>
								<th>ជ័រ</th>
								<th>ប្រហែល</th>
								<th>ជាក់ស្តែង</th>
								<th>រួចរាល់</th>
								<th>សម្អាត</th>
								<th>ក្រឡុក</th>
								<th>ដើម</th>
								<th>សំណល់</th>
							</tr>
							</thead>
							<tbody>
							<tr>
								<td
									height="38"
									class="text-center font-12"
								>{{ item.weightWax }}
								</td>
								<td class="text-center font-weight-bold font-12">{{ item.weightEstimate }}</td>
								<td
									width="50"
									class="text-center font-12"
								>{{ item.weightActual || '' }}
								</td>
								<td
									width="50"
									class="text-center font-12"
								>{{ item.weightResult || '' }}
								</td>
								<td
									width="50"
									class="text-center font-12"
								>{{ item.weightClean || '' }}
								</td>
								<td
									width="50"
									class="text-center font-12"
								>{{ item.weightShake || '' }}
								</td>
								<td
									width="100"
									class="text-center font-12"
								>{{ item.weightRoot || '' }}
								</td>
								<td
									width="60"
									class="text-center font-12"
								> {{ item.weightRemnant || '' }}
								</td>
							</tr>
							</tbody>
							<tfoot>
							<tr>
								<td
									height="40"
									class="text-center"
									colspan="3"
								>បាត់
								</td>
								<td class="text-center text-red-darken-4">
								<span v-if="item.weightResult && item.weightActual">{{
										item.weightResult - item.weightActual
									}}</span>
								</td>
								<td class="text-center text-red-darken-4">
								<span v-if="item.weightClean && item.weightResult">{{
										item.weightClean - item.weightResult
									}}</span>
								</td>
								<td class="text-center text-red-darken-4">
								<span v-if="item.weightShake && item.weightClean">{{
										item.weightShake - item.weightClean
									}}</span>
								</td>
								<td
									class="px-1"
									:class="item.weightJewelry ? 'text-center': 'text-start'"
								>
									គ្រឿង៖
									<b class="text-indigo-darken-4">
										&nbsp;{{ item.weightJewelry }}
									</b>
								</td>
								<td class="text-center text-red-darken-4">{{ item.weightCutBalance || '' }}</td>
							</tr>
							</tfoot>
						</table>
					</div>
					<div class="pl-1">
						<v-row
							dense
							no-gutters
						>
							<v-col
								cols="6"
								v-for="(detail, index) in details"
								:key="detail.id"
								class="pr-1"
							>
								<v-sheet
									elevation="0"
									border="opacity-50 thin"
									class="mt-1 pa-1 d-flex flex-row justify-space-between rounded"
									id="break_page"
								>
									<div class="flex-fill">
										<div class="font-weight-bold font-11">{{ index + 1 }}. {{
												detail.jewelryCode
											}}
										</div>
										<div class="d-flex flex-row justify-space-between align-center">ទំហំ៖
											{{ detail.grade }} - {{ detail.size }}
											<v-spacer/>
											<span
												class="text-error ml-2"
												v-if="detail.parentCode"
											>(គ្រឿងខ្វះ)</span>
										</div>
										<LogicCustomer
											:id="detail.customerId"
											#="{group, customerName}"
										>
											<div>{{ group }} - {{ customerName }}</div>
										</LogicCustomer>
										<div class="mt-1"><b>កាត់រួច</b>៖.................<span
											class="text-indigo"
										>សល់៖</span>...........
										</div>
										<div class="my-2"><b>ទទួល</b>៖
										</div>
									</div>
									<div>
										<v-img
											:src="useImageUrl(detail.avatarUrl, 200, '')"
											:width="80"
											:height="65"
										/>
										<div class="text-end font-weight-normal text-error font-11">
											{{ useDateFormat(detail.deadline, 'DD/MM/YYYY').value }}
										</div>
									</div>
								</v-sheet>
							</v-col>
						</v-row>
					</div>
					
					<div
						class="d-none d-print-block"
						style="position: fixed; bottom: 0; left: 0; padding-top: 5px"
					>
						X {{ details?.length }} គ្រឿង
					</div>
					<div
						class="text-center d-none d-print-block"
						style="position: fixed; bottom: 0; right: 0"
					>
						លេខពុម្ភ៖ &nbsp;
						<b class="text-indigo-darken-4">{{ item.remark }}</b>
						&nbsp;({{ item.materialCode }}-{{ item.netLevel }}%)
					</div>
					<!--					<div v-if="details">{{details.length}}</div>-->
				</div>
			</v-sheet>
		</div>
		<v-card-actions v-if="!hideFooter">
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			/>
			<v-spacer/>
			<v-btn
				:disabled="loading"
				:loading="loading"
				color="indigo"
				variant="flat"
				:text="$t('print')"
				prepend-icon="mdi-printer"
				@click="print"
			/>
		</v-card-actions>
	</v-card>
</template>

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
</style>