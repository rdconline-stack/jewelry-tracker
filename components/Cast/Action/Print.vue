<script
	setup
	lang="ts"
>

const prop = withDefaults(defineProps<{
	item: any;
	hideFooter?: boolean;
	isPrint?: boolean;
	keyId?: string;
}>(), {
	keyId: 'id',
	hideFooter: false,
	isPrint: true
});
const emit = defineEmits<{
	(e: 'close', item: any | null): void;
}>();

const castId = computed(() => prop.item[prop.keyId])
const {data, status} = await useLazyAsyncData('cast-paper-print', async () => {
	const [detail, details] = await Promise.all([
		useCast().findById(castId.value),
		useCast().listDetailById(castId.value)
	]);
	return {
		detail, details
	}
})
const print = () => {
	printElement('castPaper')
}
</script>

<template>
	<v-card>
		
		<div class="overflow-y-auto">
			<v-sheet
				v-if="status=='pending'"
				width="700"
				height="500"
				class="d-flex flex-column align-center justify-center"
			>
				<UtilLoading :text="`ទាញទិន្នន័យពុម្ភលេខ ${item.entryNumber}`"/>
			</v-sheet>
			
			<v-sheet
				v-if="status=='success' && data"
				width="650"
				min-height="500"
				class="pa-1 ma-2 border-dashed text-body-2 "
				rounded
				border
			>
				<div id="castPaper">
					<!--<editor-fold desc="detail">-->
					<div class="d-flex flex-row justify-space-between pa-2">
						<div class="d-flex flex-column ga-1">
							<div>Nº៖ &nbsp;<b>{{ data.detail?.entryNumber }}</b>
								<span>({{ useDateFormat(data.detail.createdAt, 'DD/MM/YY hh:mm A').value }})</span>
							</div>
							<div>បង្កើ់តដោយ៖
								<b>{{ data.detail?.createdByProfile.fullName }} {{
									}}</b>
							</div>
						</div>
						<div class="text-center d-flex flex-column ga-1 align-end">
							<div>
								លេខពុម្ភ៖ &nbsp;
								<b class="text-indigo-darken-4">{{ data.detail?.remark }}</b>
								&nbsp;({{ data.detail?.materialCode }}-{{ data.detail?.netLevel }}%)
							</div>
							<div>
								ទឹកជាក់ស្តែង៖
								<span v-if="isPrint">.........%</span>
								<b v-else>{{ data.detail?.actualNetLevel }}%</b>
								ថ្ងៃចាក់៖
								<span v-if="isPrint">..................</span>
								<b
									v-else
									class="pl-1"
								>{{ useDateFormat(data.detail?.castDate, 'DD/MM/YYYY') }}</b>
							</div>
						</div>
					</div>
					<div>
						<table class="w-100">
							<thead>
							<tr>
								<th class="font-weight-regular">ជ័រ</th>
								<th class="font-weight-regular">ប្រហែល</th>
								<th>ជាក់ស្តែង</th>
								<th>រួចរាល់</th>
								<th>សម្អាត</th>
								<th>ក្រឡុក</th>
								<th>ដើម</th>
								<th v-if="!isPrint">គ្រឿង</th>
								<th>សំណល់</th>
							</tr>
							</thead>
							<tbody>
							<tr>
								<td
									height="38"
									class="text-center font-12"
								>{{ data.detail?.weightWax }}
								</td>
								<td
									class="text-center  font-12"
									width="50"
								>{{ data.detail?.weightEstimate }}
								</td>
								<td
									width="60"
									class="text-center font-weight-bold font-12"
								>
									<span v-if="!isPrint">{{ formatNum(data.detail?.weightActual) }}</span>
								</td>
								<td
									width="60"
									class="text-center font-12"
								>
									<span v-if="!isPrint">{{ formatNum(data.detail?.weightResult) }}</span>
								</td>
								<td
									width="60"
									class="text-center font-12"
								>
									<span v-if="!isPrint">{{ formatNum(data.detail?.weightClean) }}</span>
								</td>
								<td
									width="60"
									class="text-center font-12"
								>
									<span v-if="!isPrint">{{ formatNum(data.detail?.weightShake) }}</span>
								</td>
								<td
									class="text-center font-12"
								>
									<span v-if="!isPrint">{{ formatNum(data.detail?.weightRoot) }}</span>
								</td>
								<td
									v-if="!isPrint"
									width="100"
									class="text-center font-12 font-weight-bold"
								>
									&nbsp;{{ formatNum(data.detail?.weightJewelry) }}
								</td>
								<td
									width="60"
									class="text-center font-12"
								>
									<span v-if="!isPrint">{{ formatNum(data.detail?.weightRemnant) }}</span>
								</td>
							</tr>
							</tbody>
							<tfoot>
							<tr class="text-error">
								<td
									height="40"
									class="text-center"
									colspan="3"
								>បាត់
								</td>
								<td class="text-center text-error">
									
												<span v-if="data.detail?.weightResult && data.detail?.weightActual && !isPrint">
													<v-chip
														v-if="data.detail?.weightResult - data.detail?.weightActual > 0"
														size="x-small"
														color="error"
													>
														លើស
													</v-chip>
													{{
														formatNum(Math.abs(data.detail?.weightResult - data.detail?.weightActual))
													}}
												</span>
								</td>
								<td class="text-center">
												<span v-if="data.detail?.weightClean && data.detail?.weightResult && !isPrint">
													<v-chip
														v-if="data.detail?.weightClean - data.detail?.weightResult > 0"
														size="x-small"
														color="error"
													>
														លើស
													</v-chip>
													{{
														formatNum(Math.abs(data.detail?.weightClean - data.detail?.weightResult))
													}}</span>
								</td>
								<td class="text-center ">
												<span v-if="data.detail?.weightShake && data.detail?.weightClean &&!isPrint">
													<v-chip
														v-if="data.detail?.weightShake - data.detail?.weightClean > 0"
														size="x-small"
														color="error"
													>
														លើស
													</v-chip>
													{{
														formatNum(Math.abs(data.detail?.weightShake - data.detail?.weightClean))
													}}
												</span>
								</td>
								<td
									class="px-1 text-center"
									:colspan="!isPrint? 2: 1"
								>
									<template v-if="!isPrint">
										<span class="text-black">កាត់៖</span>
										<b class="text-indigo-darken-4">
											&nbsp;{{ formatNum(data.detail?.weightJewelryCut) }}
										</b>
									</template>
									<template v-else>
										<v-sheet
											class="text-start"
										>គ្រឿង:
										</v-sheet>
									</template>
								</td>
								<td class="text-center ">
									<span v-if="!isPrint">
										<v-chip
											v-if="data.detail?.weightCutBalance > 0"
											size="x-small"
											color="error"
										>
														លើស
													</v-chip>
										{{
											formatNum(Math.abs(data.detail?.weightCutBalance))
										}}</span>
								</td>
							</tr>
							</tfoot>
						</table>
					</div>
					<!--</editor-fold>-->
					<div class="pl-1">
						<v-row
							dense
							no-gutters
						>
							<v-col
								cols="6"
								v-for="(d, index) in (<any[]>data.details || [])"
								:key="d.id"
								class="pr-1"
							>
								<v-sheet
									elevation="0"
									border="opacity-50 thin"
									class="mt-1 pa-1 d-flex flex-row justify-space-between rounded"
									id="break_page"
								>
									<div class="flex-fill">
										<div class="font-weight-bold font-10 text-primary">
											{{ index + 1 }}. {{ d?.jewelryCode }}
										</div>
										<LogicJewelryCategory
											:id="d.jewelryCategoryId"
											#default="{description}"
										>
											<div class="font-italic">{{ description }}</div>
										</LogicJewelryCategory>
										<div class="d-flex flex-row justify-space-between align-center ">
											ទំហំ៖
											<b>{{ d?.grade }}</b> - {{ d.size }}
											<v-spacer/>
											<span
												class="text-primary-darken-1"
												v-if="d.parentCode"
											>(គ្រឿងខ្វះ⭐)
											</span>
										</div>
										<LogicCustomer
											:id="d.customerId"
											#="{group, customerName}"
										>
											<div>{{ group }} - <b>{{ customerName }}</b></div>
										</LogicCustomer>
										<template v-if="isPrint">
											<div class="mt-1">
												<b>កាត់៖</b>
											</div>
											<div>
												<b>
													ទទួលបាន៖
												</b>
											</div>
										</template>
										<template v-else>
											<div class="d-flex flex-row align-center ga-1">
												<span>កាត់៖</span>
												<v-chip
													class="font-weight-bold"
													color="primary"
													size="small"
													variant="flat"
												>{{ formatNum(d?.weightResult) }}
												</v-chip>
											</div>
										</template>
									</div>
									<div>
										<v-img
											:src="useImageUrl(d.avatarUrl, 200, '')"
											:width="80"
											:height="65"
										/>
										<div class="text-end font-weight-normal text-error font-11">
											{{ useDateFormat(d?.deadline, 'DD/MM/YYYY').value }}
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
						X {{ data.details?.length }} គ្រឿង
					</div>
					<div
						class="text-center d-none d-print-block"
						style="position: fixed; bottom: 0; right: 0"
					>
						លេខពុម្ភ៖ &nbsp;
						<b class="text-indigo-darken-4">{{ item.remark }}</b>
						&nbsp;({{ item.materialCode }}-{{ item.netLevel }}%)
					</div>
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
				v-if="isPrint"
				:disabled="status=='pending'"
				:loading="status=='pending'"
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