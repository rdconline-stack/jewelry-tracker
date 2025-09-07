<script
	lang="ts"
	setup
>

const prop = defineProps<{
	id: number
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>();


const detail = ref<any>();
const responseMaterialsNet = ref<any[]>([])
const casts = ref<any>([])

const loading = ref(false);
const fetchData = async () => {
	loading.value = true
	try {
		const data = await useEntry().findStatementById({id: prop.id});
		if (data) {
			detail.value = data
			casts.value = data.casts;
			const castEntries = data.casts;
			const materialMap = new Map<string, any[]>();

			// Group entries by materialCode
			castEntries.forEach((entry: any) => {
				const group = materialMap.get(entry.materialCode) || [];
				group.push(entry);
				materialMap.set(entry.materialCode, group);
			});

			// Aggregate weights per material
			responseMaterialsNet.value = Array.from(materialMap.entries()).map(([material, entries]) => ({
				materialCode: material,
				weightNetInit: sumArray(entries, 'weightNetInit'),
				weightNetSpare: sumArray(entries, 'weightNetSpare'),
				weightNetAddedMaterial: sumArray(entries, 'weightNetAddedMaterial'),
				weightNetRemainingMaterial: sumArray(entries, 'weightNetRemainingMaterial'),
				weightNetRemainingMaterialAudit: sumArray(entries, 'weightNetRemainingMaterialAudit'),
				weightNetUpdate: sumArray(entries, 'weightNetUpdate'),
				weightNetLoss: sumArray(entries, 'weightNetLoss'),
			}));
		}
	} catch (e) {
		console.log(e)
	} finally {
		loading.value = false
	}
}

const statementVia = computed<any>(() => {
	const {castId, castDate} = detail.value;
	if (!castId && !castDate) return {title: 'general'};
	if (castId && !castDate) return {
		title: 'cst',
		value: detail.value.castRemark,
		entryNumber: detail.value.castEntryNumber
	};
	if (castDate && !castId) return {title: 'castDate', value: castDate};
});
const print = () => {
	printElement('paperClosesDetail')

};


onMounted(() => {
	fetchData()
})
</script>

<template>
	<v-card
		min-width="800"
	>
		<UtilLoading v-if="loading"></UtilLoading>
		<div v-else-if="detail">
			<v-sheet
				:height="600"
				class="pa-2 overflow-y-auto text-body-2"
			>
				<v-sheet
					id="paperClosesDetail"
				>
					<!--<editor-fold desc="Header">-->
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
							<div>{{ detail?.statementNumber }}</div>
							<div>
								បង្កើតដោយ៖<b>{{ detail?.createdByProfile?.fullName }} </b>
							</div>
						</div>
					</div>
					<!--</editor-fold>-->
					<div class="font-weight-bold text-body-2 py-2 d-flex flex-row align-center justify-center ga-1">
						<strong>បិទបញ្ជីជាង</strong>
						<template
							v-if="statementVia"
						>
							<span>{{ $t(statementVia?.title) }}៖</span>
							<span class="font-weight-bold">{{ statementVia?.entryNumber }}</span>
							<v-chip
								v-if="statementVia.value"
								color="indigo"
								size="small"
								variant="flat"
							>
									<span
										class="font-weight-bold"
									>{{
											statementVia.title == 'cst' ? statementVia.value : useDateFormat(statementVia.value, 'DD/MM/YYYY').value
										}}</span>
							</v-chip>
						</template>
					</div>
					<div
						v-if="statementVia"
						class="text-center d-none d-print-block"
						style="position: fixed; bottom: 0; right: 0"
					>
						{{ $t(statementVia.title) }}៖ &nbsp;
						<span v-if="statementVia?.entryNumber">({{ statementVia?.entryNumber }})</span>
						<v-chip
							v-if="statementVia?.value"
							color="primary"
							size="small"
						>{{ statementVia?.value }}
						</v-chip>
					</div>
					<template v-if="statementVia?.title =='castDate'">
						<StatementByCastDate
							:casts
							:value="detail?.details"
						/>
					</template>
					<template
						v-if="statementVia?.title =='general'"
					>
						<StatementBy :value="detail?.details"/>
					</template>
					<template v-if="statementVia?.title =='cst'">
						<StatementByCast :value="detail?.details"/>
					</template>

					<!--					<div class="py-2 font-weight-bold text-body-2">សរុប:</div>-->
					<div
						class="d-none d-print-block"
						style="position: fixed; bottom: 0; left: 0; padding-top: 5px"
					>
						x {{ detail.details?.length }} បញ្ជី
					</div>

					<table
						v-if="detail"
						class="w-100"
					>
						<tbody>
						<tr>
							<td class="text-center">{{ detail.details.length }}</td>
							<td class="text-center font-weight-bold">{{ formatNum(detail?.weightInit) }}</td>
							<td class="text-center">{{ formatNum(detail?.weightSpare) }}</td>
							<td class="text-center">
								{{
									formatNum(detail?.weightAddedMaterial + detail?.weightAddedStone, 'standard', 0, true)
								}}
							</td>
							<td class="text-center">{{
									formatNum(detail?.weightRemainingMaterial + detail?.weightRemainingStone)
								}}
								<b>{{
										formatNum(sumKeys(detail.details, ['weightRemainingMaterial', 'weightRemainingStone']))
									}}</b>
							</td>
							<td class="text-center">{{
									formatNum(detail?.weightRemainingMaterialAudit)
								}}
							</td>
							<td class="text-center font-weight-bold">{{
									formatNum(detail?.weightUpdate)
								}}
							</td>
							<td class="text-center">
								<b>{{ formattedWeight(detail?.weightLoss) }}</b>
							</td>
						</tr>
						</tbody>
						<tfoot>
						<tr>
							<!--							<td class="text-center">គិតសុទ្ធ(24k)</td>-->
							<!--							<td class="text-center font-weight-bold">{{ formatNum(detail.weightNetInit) }}</td>-->
							<!--							<td class="text-center">{{ formatNum(detail.weightNetSpare) }}</td>-->
							<!--							<td class="text-center">{{-->
							<!--									formatNum(detail.weightNetAddedMaterial)-->
							<!--								}}-->
							<!--							</td>-->
							<!--							<td class="text-center">{{-->
							<!--									formatNum(detail.weightNetRemainingMaterial)-->
							<!--								}}-->
							<!--							</td>-->
							<!--							<td class="text-center">{{-->
							<!--									formatNum(detail.weightNetRemainingMaterialAudit)-->
							<!--								}}-->
							<!--							</td>-->
							<!--							<td class="text-center font-weight-bold">{{-->
							<!--									formatNum(detail.weightNetUpdate)-->
							<!--								}}-->
							<!--							</td>-->
							<!--							<td class="text-center">-->
							<!--								<span v-if="detail.weightLoss < 0">{{ $t('over') }}</span>-->
							<!--								<span class="text-red font-weight-bold">{{-->
							<!--										formatNum(Math.abs(detail.weightNetLoss))-->
							<!--									}}</span>-->
							<!--							</td>-->
						</tr>
						</tfoot>
						<thead>
						<tr>
							<th>
								{{ $t('quantity') + $t('entry') }}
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
					</table>
					<table width="100%">
						<thead>
						<tr>
							<th
								class="text-center"
							>
								ធាតុ
							</th>
							<th></th>
							<th></th>
							<th></th>
							<th></th>
							<th></th>
							<th></th>
						</tr>
						</thead>
						<tbody>
						<tr v-for="m in (<any[]>responseMaterialsNet || [])">
							<td>{{ m.materialCode }}</td>
							<td>{{ formatNum(m.weightNetInit) }}</td>
							<td>{{ formatNum(m.weightNetSpare) }}</td>
							<td>{{ formatNum(m.weightNetAddedMaterial) }}</td>
							<td>{{ formatNum(m.weightNetRemainingMaterial) }}</td>
							<td>{{ formatNum(m.weightNetUpdate) }}</td>
							<td>{{ formattedWeight(m.weightNetLoss) }}</td>
						</tr>
						</tbody>
					</table>
				</v-sheet>
			</v-sheet>
		</div>

		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer/>
			<UtilBtnSubmit
				append-icon="mdi-printer"
				text="print"
				@submit="print"
			/>
		</v-card-actions>
		<v-divider/>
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
