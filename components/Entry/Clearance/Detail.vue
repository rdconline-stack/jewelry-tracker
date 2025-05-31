<script
	setup
	lang="ts"
>

const prop = defineProps<{
	id: number
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>()
const {
	data: detail,
	status,
} = useLazyAsyncData('statementById', async () => await useEntry().findStatementById({id: prop.id}));
const print = () => {
	printElement('paperClosesDetail')
};
const indexDetails = computed(() => detail.value.details.sort((a: any, b: any) => a.castId - b.castId).map((item: any, index: number) => {
	return {
		...item,
		globalIndex: index + 1,
	}
}));

const castIds = computed(() => [...new Set(detail.value.details.map((item: any) => item.castId))]);
</script>

<template>
	<v-card>
		<v-card-text class="pa-2 overflow-y-auto text-body-2">
			<v-sheet
				min-width="700"
				min-height="600"
				class="d-flex flex-row align-center justify-center"
				v-if="status =='pending'"
			>
				<UtilLoading/>
			</v-sheet>
			<div
				id="paperClosesDetail"
				v-if="status == 'success' "
			>
				<div
					class="d-flex flex-row justify-space-between text-body-2"
				>
					<div class="text-body-2 d-flex flex-column align-start ga-1">
						<div>
							<v-icon icon="mdi-printer"/>
							: {{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A').value }}
						</div>
						<div>
							កាលបរិច្ឆេទបង្កើត៖
							: <b>{{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm A').value }}</b>
						</div>
					
					</div>
					<div class="text-body-2 d-flex flex-column align-end">
						<div>{{ detail.statementNumber }}</div>
						<div>
							បង្កើតដោយ៖<b>{{ detail.createdByProfile?.fullName }} </b>
						</div>
					</div>
				</div>
				<div class="font-weight-bold text-body-2 py-2 d-flex flex-row align-center justify-center ga-1">
					<strong>បិទបញ្ជីជាង</strong>
					<template
						v-if="detail.castId"
					>
						<span>ពុម្ភ៖</span>
						<v-chip
							size="small"
							color="indigo"
							variant="flat"
						>
							<span class="font-weight-bold">{{ detail.castRemark }}</span>
						</v-chip>
						<pre class="text-caption font-weight-bold text-indigo">{{ detail.castEntryNumber }}</pre>
					</template>
				</div>
				<table
					class="w-100"
					v-if="!detail.castId"
				>
					<thead>
					<tr>
						<th
							width="20"
						>
							{{ $t('index') }}.
						</th>
						<th>
							{{ $t('cast') }}
						</th>
						<!--						<th>-->
						<!--							{{ $t('date') }}-->
						<!--						</th>-->
						<th>
							{{ $t('entryNumber') }}
						</th>
						<th>
							{{ $t('quantity') + $t('jw') }}
						</th>
						<th>
							{{ $t('init') }}
						</th>
						<th>
							{{ $t('add') }}
						</th>
						<th class="text-center">
							{{ $t('spare') }}
						</th>
						<th>
							{{ $t('return') }}
						</th>
						<th>
							{{ $t('update') }}
						</th>
						<th>
							{{ $t('loss') }}
						</th>
					</tr>
					</thead>
					<tbody>
					<template v-for="castId in castIds">
						<tr
							v-for="(item, index) in indexDetails.filter((i: any)=> i.castId == castId)"
							:key="index"
						>
							<td
								width="20"
								class="text-center"
							>{{ item.globalIndex }}.
							</td>
							<td
								v-if="index === 0"
								:rowspan="indexDetails.filter((it: any) => it.castId == castId).length"
							>
								<div
									class="d-flex flex-row align-center"
									v-if="item.castId"
								>
									<div class="font-weight-bold">{{ item.castRemark }}</div>
									<v-chip
										size="x-small"
										v-if="item.castDate"
									>
										<div
											class="font-weight-bold"
										>{{
												useDateFormat(item.castDate, 'DD/MM/YY').value
											}}
										</div>
									</v-chip>
								</div>
								<span>{{ item.castEntryNumber }}</span>
							</td>
							<!--							<td>-->
							<!--								<div class="text-caption font-weight-bold">-->
							<!--									<div class="text-caption font-weight-bold">-->
							<!--										{{ useDateFormat(item.closableUpdatedAt, 'DD/MM/YY').value }}-->
							<!--									</div>-->
							<!--								</div>-->
							<!--							</td>-->
							<td>
								<LogicEntryCategory
									:id="item.entryCategoryId"
									#default="{title}"
								>
									<v-sheet
										min-width="90"
										max-width="159"
									>
										<span>{{ title }}</span>
										<div class="font-weight-bold">{{ item.entryNumber }}</div>
									
									</v-sheet>
								</LogicEntryCategory>
							</td>
							<td class="text-center">{{ item.jewelryTotalCount }}</td>
							<td class="font-weight-bold">{{ formatNumber(item.weightInit) }}</td>
							<td class="text-end">
								<v-sheet width="28">
									<span v-if="item.weightAddedMaterial + item.weightAddedStone">+
									{{ formatNumber(item.weightAddedMaterial + item.weightAddedStone) }}
									</span>
								</v-sheet>
							</td>
							<td
								class="text-end"
							>
								<v-sheet width="25"><span v-if="item.weightSpare">{{
										formatNumber(item.weightSpare)
									}}</span></v-sheet>
							</td>
							<td
								class="text-end"
							>
								<div>
									{{ formatNumber(item.weightRemainingMaterial + item.weightRemainingStone) }}
								</div>
								<div
									class="d-flex flex-row align-center justify-end"
									v-if="item.weightRemainingMaterialAudit"
								>
									<v-icon
										size="x-small"
										icon="mdi-recycle-variant"
									/>
									:
									<span class=" font-weight-bold">{{
											formatNumber(item.weightRemainingMaterialAudit)
										}}</span>
								</div>
							</td>
							<td class="text-end font-weight-bold">{{ formatNumber(item.weightUpdate) }}</td>
							<td class="text-end">
								<span class="text-red font-weight-bold">{{
										formatNumber(Math.abs(item.weightLoss))
									}}</span>
								<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>
							</td>
						</tr>
					</template>
					</tbody>
				</table>
				<table
					class="w-100"
					v-if="detail.castId"
				>
					<thead>
					<tr>
						<th
							width="20"
						>
							{{ $t('index') }}.
						</th>
						<th>
							{{ $t('entryNumber') }}
						</th>
						<th>
							{{ $t('quantity') + $t('jw') }}
						</th>
						<th>
							{{ $t('init') }}
						</th>
						<th>
							{{ $t('add') }}
						</th>
						<th class="text-center">
							{{ $t('spare') }}
						</th>
						<th>
							{{ $t('return') }}
						</th>
						<th>
							{{ $t('update') }}
						</th>
						<th>
							{{ $t('loss') }}
						</th>
					</tr>
					</thead>
					<tbody>
					<tr
						v-for="(item, index) in detail.details"
						:key="index"
					>
						
						<td
							width="20"
							class="text-center"
						>{{ index + 1 }}.
						</td>
						<!--							<td>-->
						<!--								<div class="text-caption font-weight-bold">-->
						<!--									<div class="text-caption font-weight-bold">-->
						<!--										{{ useDateFormat(item.closableUpdatedAt, 'DD/MM/YY').value }}-->
						<!--									</div>-->
						<!--								</div>-->
						<!--							</td>-->
						<td class="text-caption">
							<LogicEntryCategory
								:id="item.entryCategoryId"
								#default="{title}"
							>
								<v-sheet
									min-width="90"
									max-width="159"
								>
									<span>{{ title }}</span>
									<div class="font-weight-bold">{{ item.entryNumber }}</div>
								</v-sheet>
							</LogicEntryCategory>
						</td>
						<td class="text-center">{{ item.jewelryTotalCount }}</td>
						<td class="font-weight-bold">{{ formatNumber(item.weightInit) }}</td>
						<td class="text-end">
							<v-sheet width="28">
									<span v-if="item.weightAddedMaterial + item.weightAddedStone">+
									{{ formatNumber(item.weightAddedMaterial + item.weightAddedStone) }}
									</span>
							</v-sheet>
						</td>
						<td
							class="text-end"
						>
							<v-sheet width="25"><span v-if="item.weightSpare">{{
									formatNumber(item.weightSpare)
								}}</span></v-sheet>
						</td>
						<td
							class="text-end"
						>
							<div>
								{{ formatNumber(item.weightRemainingMaterial + item.weightRemainingStone) }}
							</div>
							<div
								class="d-flex flex-row align-center justify-end"
								v-if="item.weightRemainingMaterialAudit"
							>
								<v-icon
									size="x-small"
									icon="mdi-recycle-variant"
								/>
								:
								<span class=" font-weight-bold">{{
										formatNumber(item.weightRemainingMaterialAudit)
									}}</span>
							</div>
						</td>
						<td class="text-end font-weight-bold">{{ formatNumber(item.weightUpdate) }}</td>
						<td class="text-end">
								<span class="text-red font-weight-bold">{{
										formatNumber(Math.abs(item.weightLoss))
									}}</span>
							<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>
						</td>
					</tr>
					</tbody>
				</table>
				<div class="py-2 font-weight-bold text-body-2">សរុប:</div>
				<table
					class="w-100"
					v-if="detail"
				>
					<thead>
					<tr>
						<th>
							{{ $t('quantity') + $t('jw') }}
						</th>
						<th>
							{{ $t('weightInit') }}
						</th>
						<th>
							{{ $t('weightSpare') }}
						</th>
						<th>
							{{ $t('weight') + $t('add') }}
						</th>
						
						<th>
							{{ $t('remain') + $t('jeweller') }}
						</th>
						<th>
							{{ $t('debris') + '♻' }}
						</th>
						<th>
							{{ $t('weightUpdate') }}
						</th>
						<th>
							{{ $t('weightLoss') }}
						</th>
					</tr>
					</thead>
					<tbody>
					<tr>
						<td class="text-center">{{ detail.jewelryTotalCount }}</td>
						<td class="text-center font-weight-bold">{{ formatNumber(detail.weightInit) }}</td>
						<td class="text-center">{{ formatNumber(detail.weightSpare) }}</td>
						<td class="text-center">{{
								formatNumber(detail.weightAddedMaterial + detail.weightAddedStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(detail.weightRemainingMaterial + detail.weightRemainingStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(detail.weightRemainingMaterialAudit)
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								formatNumber(detail.weightUpdate)
							}}
						</td>
						<td class="text-center">
							<span v-if="detail.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									formatNumber(Math.abs(detail.weightLoss))
								}}</span>
						</td>
					</tr>
					</tbody>
					<tfoot>
					<tr>
						<td class="text-center">គិតសុទ្ធ(24k)</td>
						<td class="text-center font-weight-bold">{{ formatNumber(detail.weightNetInit) }}</td>
						<td class="text-center">{{ formatNumber(detail.weightNetSpare) }}</td>
						<td class="text-center">{{
								formatNumber(detail.weightNetAddedMaterial)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(detail.weightNetRemainingMaterial)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(detail.weightNetRemainingMaterialAudit)
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								formatNumber(detail.weightNetUpdate)
							}}
						</td>
						<td class="text-center">
							<span v-if="detail.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									formatNumber(Math.abs(detail.weightNetLoss))
								}}</span>
						</td>
					</tr>
					</tfoot>
				</table>
			</div>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer/>
			<UtilBtnSubmit
				@submit="print"
				text="print"
				append-icon="mdi-printer"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>
div {
	@media print {
		font-size: 10px;
	}
}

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

th {
	text-align: center;
}

td {
	padding: 5px;
}

tr {
	@media print {
		page-break-before: auto;
	}
}

</style>