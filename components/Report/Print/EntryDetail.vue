<script
	setup
	lang="ts"
>

import {useDateFormat} from "@vueuse/core";
import {calculateDuration} from "~/types/util";
import {useDate} from "vuetify";

const prop = defineProps<{
	filter: any,
	limit: number
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const {
	data,
	status,
} = await useLazyAsyncData('entry-detail-loss', () => useReport().entryDetail({
	...prop.filter,
	limit: prop.limit,
}))

const print = () => {
	printElement('paperEntryLossDetail')
}
</script>

<template>
	<v-card
		min-width="500"
		max-width="900"
	>
		<v-card-text class="pa-1">
			<v-sheet
				min-height="700"
				class="overflow-y-auto"
				min-width="800"
				max-height="800"
			
			>
				<div
					v-if="status=='pending'"
					class="text-center"
				>Loading data!
				</div>
				
				<div
					v-if="status=='success'"
					id="paperEntryLossDetail"
				>
					<div class="d-flex flex-row align-center text-body-2">
						<v-icon icon="mdi-calendar-end"/>
						:
						<span>{{ useDate().format(filter.startDate, 'fullDateWithWeekday') }}-</span>
						<span>{{ useDate().format(filter.endDate, 'fullDateWithWeekday') }}</span>
						,
						<v-checkbox
							readonly
							:model-value="filter.isNet"
							label="24k"
							color="orange"
							density="compact"
							hide-details
						/>
					</div>
					<div class="text-caption">
						
						<!--<editor-fold desc="Detail">-->
						<div class="mt-2">
							<table
								class="w-100"
							>
								<tr>
									<th>Nº</th>
									<th>ពត៏មានគ្រឿង</th>
									<th>កាលបរិច្ឆេទ/រយះពេល</th>
									<th>
										<span>ទម្ងន់ផ្តល់</span>
										<v-icon
											size="x-small"
											icon="mdi-arrow-top-right"
										/>
									</th>
									<th>
										<span>ទទួលបាន</span>
										<v-icon
											size="x-small"
											icon="mdi-arrow-bottom-left"
										/>
									</th>
									<th>
										<span>balance</span>
										<v-icon
											size="x-small"
											icon="mdi-plus-minus-box"
										/>
									</th>
								</tr>
								<template v-for="item in data?.records">
									<tr :class="item.status=== 'finished' ? 'bg-green-lighten-5' : ''">
										<td
											class="text-center"
											width="30"
										>{{ item.index }}
										</td>
										<td>
											<b>{{ item.jewelryCode }}</b>
											<div class="text-caption">
												{{ item.entryNumber }}
												<v-chip
													size="x-small"
													class="font-weight-bold"
												>{{ item.materialCode }}-{{ item.netLevel }}%
												</v-chip>
											</div>
										</td>
										<td width="130">
											<div class="d-flex flex-row align-center text-caption">
												<v-sheet
													width="80"
													class="d-flex flex-column bg-transparent"
												>
													<div class="font-weight-bold">{{
															useDateFormat(item.createdAt, 'DD/MM HH:mm ').value
														}}
													</div>
													<div v-if="item.status==='finished'">{{
															useDateFormat(item.updatedAt, 'DD/MM HH:mm').value
														}}
													</div>
												</v-sheet>
												<v-sheet
													width="45"
													class="font-weight-bold bg-transparent"
													v-if="item.status==='finished'"
												>{{
														calculateDuration(new Date(item.createdAt), new Date(item.updatedAt)).displayDate.value
													}}
												</v-sheet>
											</div>
										</td>
										<td
											width="70"
											class="text-end pr-1"
										>
											<div>
												{{
													formatNumber(item.weightJeweller / 26.666, 'standard', 3)
												}}g
											</div>
											<div class="font-weight-bold text-body-2">{{
													formatNumber(item.weightJeweller)
												}}
											</div>
										</td>
										<td
											width="70"
											class="text-end pr-1"
										>
											<div>
												{{
													formatNumber(item.weightUpdate / 26.666, 'standard', 3)
												}}g
											</div>
											<div class="font-weight-bold text-body-2">{{
													formatNumber(item.weightUpdate)
												}}
											</div>
										</td>
										<td
											width="70"
											class="text-end pr-1"
										>
											<div><span v-if="item.weightUpdate-item.weightJeweller > 0">លើស</span>
												{{
													formatNumber((Math.abs(item.weightUpdate - item.weightJeweller)) / 26.666, 'standard', 3)
												}}g
											
											</div>
											<div class="font-weight-bold text-body-2">
												{{
													formatNumber(Math.abs(item.weightUpdate - item.weightJeweller))
												}}
											</div>
										</td>
									</tr>
								</template>
								
								<tr>
									<td colspan="3">សរុប</td>
									<td class="text-end pr-1">
										<div>
											{{
												formatNumber(data?.summary.weightJeweller / 26.666, 'standard', 3)
											}}g
										</div>
										<div class="font-weight-bold text-body-2">{{
												formatNumber(data?.summary.weightJeweller)
											}}
										</div>
									</td>
									<td class="text-end pr-1">
										
										<div>
											{{
												formatNumber(data?.summary.weightUpdate / 26.666, 'standard', 3)
											}}g
										</div>
										<div class="font-weight-bold text-body-2">{{
												formatNumber(data?.summary.weightUpdate)
											}}
										</div>
									</td>
									<td
										width="70"
										class="text-end pr-1"
									>
										<div><span v-if="data?.summary.weightUpdate-data?.summary.weightJeweller > 0">លើស</span>
											{{
												formatNumber((Math.abs(data?.summary.weightUpdate - data?.summary.weightJeweller)) / 26.666, 'standard', 3)
											}}g
										</div>
										<div class="font-weight-bold text-body-2">
											{{
												formatNumber(Math.abs(data?.summary.weightUpdate - data?.summary.weightJeweller))
											}}
										
										</div>
									</td>
								</tr>
							</table>
						</div>
						<!--</editor-fold>-->
						<!--<editor-fold desc="Print section">-->
					
					</div>
				</div>
			</v-sheet>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer></v-spacer>
			<UtilBtnSubmit
				append-icon="mdi-printer"
				text="print"
				@submit="print"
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