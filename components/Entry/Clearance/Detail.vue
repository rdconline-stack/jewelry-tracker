<script
	setup
	lang="ts"
>

const prop = defineProps<{
	id: number
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>();


const detail = ref<any>({})
// const {
// 	data: detail,
// 	status,
// } = useLazyAsyncData('statementById', async () => await useEntry().findStatementById({id: prop.id}));
// const print = () => {
// 	printElement('paperClosesDetail')
// };
const indexDetails = computed(() => detail.value.details.sort((a: any, b: any) => a.castId - b.castId).map((item: any, index: number) => {
	return {
		...item,
		globalIndex: index + 1,
	}
}));

const castIds = computed<number[]>(() => [...new Set(detail.value.details.map((item: any) => item.castId))]);
const materialNetRecord = computed(() => {
	const casts = detail.value.casts;
	return casts || [];
})
const statementVia = computed(() => {
	const {castId, castDate} = detail.value;
	if (!castId && !castDate) return {title: 'general'};
	if (castId && !castDate) return {
		title: 'cst',
		value: detail.value.castRemark,
		entryNumber: detail.value.castEntryNumber
	};
	if (castDate && !castId) return {title: 'castDate', value: castDate};
});
const foundByCastId = (id: number) => {
	return indexDetails.value.find((item: any) => item.castId === id) || undefined;
}
</script>

<template>
	<v-card
		min-width="800"
		v-if="detail"
	>
		<!--		<v-card-text class="pa-2 overflow-y-auto text-body-2">-->
		<!--			<v-sheet-->
		<!--				min-width="800"-->
		<!--				min-height="600"-->
		<!--				class="d-flex flex-row align-center justify-center"-->
		<!--				v-if="status =='pending'"-->
		<!--			>-->
		<!--				<UtilLoading/>-->
		<!--			</v-sheet>-->
		<!--			<div-->
		<!--				id="paperClosesDetail"-->
		<!--			>-->
		<!--				<div-->
		<!--					class="d-flex flex-row justify-space-between text-body-2"-->
		<!--				>-->
		<!--					<div class="text-body-2 d-flex flex-column align-start ga-1">-->
		<!--						<div>-->
		<!--							<v-icon icon="mdi-printer"/>-->
		<!--							: {{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A').value }}-->
		<!--						</div>-->
		<!--						<div>-->
		<!--							កាលបរិច្ឆេទបង្កើត៖-->
		<!--							: <b>{{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm A').value }}</b>-->
		<!--						</div>-->
		<!--					-->
		<!--					</div>-->
		<!--					<div class="text-body-2 d-flex flex-column align-end">-->
		<!--						<div>{{ detail.statementNumber }}</div>-->
		<!--						<div>-->
		<!--							បង្កើតដោយ៖<b>{{ detail.createdByProfile?.fullName }} </b>-->
		<!--						</div>-->
		<!--					</div>-->
		<!--				</div>-->
		<!--				<div class="font-weight-bold text-body-2 py-2 d-flex flex-row align-center justify-center ga-1">-->
		<!--					<strong>បិទបញ្ជីជាង</strong>-->
		<!--					<template-->
		<!--						v-if="statementVia"-->
		<!--					>-->
		<!--						<span>{{ $t(statementVia?.title) }}៖</span>-->
		<!--						<v-chip-->
		<!--							size="small"-->
		<!--							color="indigo"-->
		<!--							variant="flat"-->
		<!--							v-if="statementVia.value"-->
		<!--						>-->
		<!--							<span-->
		<!--								class="font-weight-bold"-->
		<!--							>{{-->
		<!--									statementVia.title == 'cst' ? statementVia?.value : useDateFormat(statementVia.value, 'DD/MM/YYYY').value-->
		<!--								}}</span>-->
		<!--						</v-chip>-->
		<!--						<span class="font-weight-bold">{{ statementVia?.entryNumber }}</span>-->
		<!--					</template>-->
		<!--				</div>-->
		<!--				<table-->
		<!--					class="w-100"-->
		<!--					v-if="statementVia?.title =='general'"-->
		<!--				>-->
		<!--					<thead>-->
		<!--					<tr>-->
		<!--						<th-->
		<!--							width="20"-->
		<!--						>-->
		<!--							{{ $t('index') }}.-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('entryNumber') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('quantity') + $t('jw') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('init') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('add') }}-->
		<!--						</th>-->
		<!--						<th class="text-center">-->
		<!--							{{ $t('spare') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('return') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('update') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('loss') }}-->
		<!--						</th>-->
		<!--					</tr>-->
		<!--					</thead>-->
		<!--					<tbody>-->
		<!--					<tr-->
		<!--						v-for="(item, index) in indexDetails"-->
		<!--						:key="index"-->
		<!--					>-->
		<!--						<td-->
		<!--							width="20"-->
		<!--							class="text-center"-->
		<!--						>{{ item.globalIndex }}.-->
		<!--						</td>-->
		<!--						<td>-->
		<!--							<LogicEntryCategory-->
		<!--								:id="item.entryCategoryId"-->
		<!--								#default="{title}"-->
		<!--							>-->
		<!--								<v-sheet-->
		<!--									min-width="90"-->
		<!--									max-width="159"-->
		<!--								>-->
		<!--									<span>{{ title }}</span>-->
		<!--									<div class="font-weight-bold">{{ item.entryNumber }}</div>-->
		<!--								-->
		<!--								</v-sheet>-->
		<!--							</LogicEntryCategory>-->
		<!--						</td>-->
		<!--						<td class="text-center">{{ item.jewelryTotalCount }}</td>-->
		<!--						<td class="">{{ formatNum(item.weightInit) }}</td>-->
		<!--						<td class="text-end">-->
		<!--							<v-sheet width="30">-->
		<!--									<span v-if="item.weightAddedMaterial + item.weightAddedStone">+-->
		<!--									{{ formatNum(item.weightAddedMaterial + item.weightAddedStone) }}-->
		<!--									</span>-->
		<!--							</v-sheet>-->
		<!--						</td>-->
		<!--						<td-->
		<!--							class="text-end"-->
		<!--						>-->
		<!--							<v-sheet width="25">-->
		<!--									<span v-if="item.weightSpare">{{-->
		<!--											formatNum(item.weightSpare)-->
		<!--										}}</span></v-sheet>-->
		<!--						</td>-->
		<!--						<td-->
		<!--							class="text-end"-->
		<!--						>-->
		<!--							<div>-->
		<!--								{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}-->
		<!--							</div>-->
		<!--							<div-->
		<!--								class="d-flex flex-row align-center justify-end"-->
		<!--								v-if="item.weightRemainingMaterialAudit"-->
		<!--							>-->
		<!--								<v-icon-->
		<!--									size="x-small"-->
		<!--									icon="mdi-recycle-variant"-->
		<!--								/>-->
		<!--								:-->
		<!--								<span class=" ">{{-->
		<!--										formatNum(item.weightRemainingMaterialAudit)-->
		<!--									}}</span>-->
		<!--							</div>-->
		<!--						</td>-->
		<!--						<td class="text-end ">{{ formatNum(item.weightUpdate) }}</td>-->
		<!--						<td class="text-end">-->
		<!--								<span class="text-red ">{{-->
		<!--										formatNum(Math.abs(item.weightLoss))-->
		<!--									}}</span>-->
		<!--							<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>-->
		<!--						</td>-->
		<!--					</tr>-->
		<!--					</tbody>-->
		<!--				</table>-->
		<!--				<table-->
		<!--					class="w-100"-->
		<!--					v-if="statementVia?.title =='castDate'"-->
		<!--				>-->
		<!--					<thead>-->
		<!--					<tr>-->
		<!--						<th-->
		<!--							width="20"-->
		<!--						>-->
		<!--							{{ $t('index') }}.-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('entryNumber') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('quantity') + $t('jw') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('init') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('add') }}-->
		<!--						</th>-->
		<!--						<th class="text-center">-->
		<!--							{{ $t('spare') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('return') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('update') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('loss') }}-->
		<!--						</th>-->
		<!--					</tr>-->
		<!--					</thead>-->
		<!--					<tbody>-->
		<!--					<template v-for="(castId, i) in castIds">-->
		<!--						<tr-->
		<!--							v-for="(item, index) in indexDetails.filter((i: any)=> i.castId == castId)"-->
		<!--							:key="index"-->
		<!--						>-->
		<!--							<td-->
		<!--								width="20"-->
		<!--								class="text-center"-->
		<!--								v-if="index === 0"-->
		<!--								:rowspan="indexDetails.filter((it: any) => it.castId == castId).length + 1"-->
		<!--							>{{ i + 1 }}.-->
		<!--							</td>-->
		<!--							<td>-->
		<!--								<LogicEntryCategory-->
		<!--									:id="item.entryCategoryId"-->
		<!--									#default="{title}"-->
		<!--								>-->
		<!--									<v-sheet-->
		<!--										min-width="90"-->
		<!--										max-width="159"-->
		<!--									>-->
		<!--										<span>{{ title }}</span>-->
		<!--										<div class="font-weight-bold">{{ item.entryNumber }}</div>-->
		<!--									-->
		<!--									</v-sheet>-->
		<!--								</LogicEntryCategory>-->
		<!--							</td>-->
		<!--							<td class="text-center">{{ item.jewelryTotalCount }}</td>-->
		<!--							<td class="">{{ formatNum(item.weightInit) }}</td>-->
		<!--							<td class="text-end">-->
		<!--								<v-sheet width="30">-->
		<!--									<span v-if="item.weightAddedMaterial + item.weightAddedStone">+-->
		<!--									{{ formatNum(item.weightAddedMaterial + item.weightAddedStone) }}-->
		<!--									</span>-->
		<!--								</v-sheet>-->
		<!--							</td>-->
		<!--							<td-->
		<!--								class="text-end"-->
		<!--							>-->
		<!--								<v-sheet width="25">-->
		<!--									<span v-if="item.weightSpare">{{-->
		<!--											formatNum(item.weightSpare)-->
		<!--										}}</span></v-sheet>-->
		<!--							</td>-->
		<!--							<td-->
		<!--								class="text-end"-->
		<!--							>-->
		<!--								<div>-->
		<!--									{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}-->
		<!--								</div>-->
		<!--								<div-->
		<!--									class="d-flex flex-row align-center justify-end"-->
		<!--									v-if="item.weightRemainingMaterialAudit"-->
		<!--								>-->
		<!--									<v-icon-->
		<!--										size="x-small"-->
		<!--										icon="mdi-recycle-variant"-->
		<!--									/>-->
		<!--									:-->
		<!--									<span class=" ">{{-->
		<!--											formatNum(item.weightRemainingMaterialAudit)-->
		<!--										}}</span>-->
		<!--								</div>-->
		<!--							</td>-->
		<!--							<td class="text-end ">{{ formatNum(item.weightUpdate) }}</td>-->
		<!--							<td class="text-end">-->
		<!--								<span class="text-red ">{{-->
		<!--										formatNum(Math.abs(item.weightLoss))-->
		<!--									}}</span>-->
		<!--								<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>-->
		<!--							</td>-->
		<!--						</tr>-->
		<!--						<tr-->
		<!--							class="font-weight-bold"-->
		<!--						>-->
		<!--							<td-->
		<!--								colspan="2"-->
		<!--							>-->
		<!--								<v-icon-->
		<!--									size="small"-->
		<!--									icon="mdi-arrow-right-bottom"-->
		<!--								/>-->
		<!--								ពុម្ភ៖-->
		<!--								<v-chip-->
		<!--									size="small"-->
		<!--									variant="flat"-->
		<!--									color="primary"-->
		<!--								>{{ foundByCastId(castId).castRemark }}-->
		<!--								</v-chip>-->
		<!--								<span class="font-weight-bold pl-2">{{ foundByCastId(castId).castEntryNumber }}</span>-->
		<!--							-->
		<!--							</td>-->
		<!--							<td class="text-center font-weight-bold">-->
		<!--								{{-->
		<!--									formatNum(-->
		<!--										sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--											'weightInit'-->
		<!--										)-->
		<!--									)-->
		<!--								}}-->
		<!--							</td>-->
		<!--							<td class="text-center">-->
		<!--								{{-->
		<!--									'+' +-->
		<!--									formatNum(-->
		<!--										sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--											'weightAddedMaterial',-->
		<!--										)-->
		<!--										+-->
		<!--										sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--											'weightAddedStone',-->
		<!--										)-->
		<!--									)-->
		<!--								}}-->
		<!--							</td>-->
		<!--							<td class="text-end">-->
		<!--								{{-->
		<!--									formatNum(sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--										'weightSpare',-->
		<!--									))-->
		<!--								}}-->
		<!--							</td>-->
		<!--							<td-->
		<!--							-->
		<!--							>-->
		<!--								<div class="text-end">-->
		<!--									{{-->
		<!--										formatNum(-->
		<!--											sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--												'weightRemainingMaterial') +-->
		<!--											sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--												'weightRemainingStone'))-->
		<!--									}}-->
		<!--								</div>-->
		<!--								<div-->
		<!--									class="d-flex flex-row align-center justify-end"-->
		<!--								>-->
		<!--									<v-icon-->
		<!--										size="x-small"-->
		<!--										icon="mdi-recycle-variant"-->
		<!--									/>-->
		<!--									:-->
		<!--									<span class="text-medium-emphasis">{{-->
		<!--											formatNum(sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--												'weightRemainingMaterialAudit'))-->
		<!--										}}</span>-->
		<!--								</div>-->
		<!--							</td>-->
		<!--							<td-->
		<!--								class="text-end"-->
		<!--							>-->
		<!--								{{-->
		<!--									formatNum(sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--										'weightUpdate'))-->
		<!--								}}-->
		<!--							</td>-->
		<!--							<td class="text-end">-->
		<!--								<span class="text-error">{{-->
		<!--										formatNum(Math.abs(sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--											'weightLoss')))-->
		<!--									}}</span>-->
		<!--								<span-->
		<!--									v-if="sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
		<!--												'weightLoss') <0"-->
		<!--								>{{ $t('over') }}</span>-->
		<!--							</td>-->
		<!--						</tr>-->
		<!--					</template>-->
		<!--					</tbody>-->
		<!--				</table>-->
		<!--				<table-->
		<!--					class="w-100"-->
		<!--					v-if="statementVia?.title =='cst'"-->
		<!--				>-->
		<!--					<thead>-->
		<!--					<tr>-->
		<!--						<th-->
		<!--							width="20"-->
		<!--						>-->
		<!--							{{ $t('index') }}.-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('entryNumber') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('quantity') + $t('jw') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('init') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('add') }}-->
		<!--						</th>-->
		<!--						<th class="text-center">-->
		<!--							{{ $t('spare') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('return') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('update') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('loss') }}-->
		<!--						</th>-->
		<!--					</tr>-->
		<!--					</thead>-->
		<!--					<tbody>-->
		<!--					<tr-->
		<!--						v-for="(item, index) in detail.details"-->
		<!--						:key="index"-->
		<!--					>-->
		<!--						-->
		<!--						<td-->
		<!--							width="20"-->
		<!--							class="text-center"-->
		<!--						>{{ index + 1 }}.-->
		<!--						</td>-->
		<!--						<td class="text-caption">-->
		<!--							<LogicEntryCategory-->
		<!--								:id="item.entryCategoryId"-->
		<!--								#default="{title}"-->
		<!--							>-->
		<!--								<v-sheet-->
		<!--									min-width="90"-->
		<!--									max-width="159"-->
		<!--								>-->
		<!--									<span>{{ title }}</span>-->
		<!--									<div class="font-weight-bold">{{ item.entryNumber }}</div>-->
		<!--								</v-sheet>-->
		<!--							</LogicEntryCategory>-->
		<!--						</td>-->
		<!--						<td class="text-center">{{ item.jewelryTotalCount }}</td>-->
		<!--						<td class="font-weight-bold">{{ formatNum(item.weightInit) }}</td>-->
		<!--						<td class="text-end">-->
		<!--							<v-sheet width="28">-->
		<!--									<span v-if="item.weightAddedMaterial + item.weightAddedStone">+-->
		<!--									{{ formatNum(item.weightAddedMaterial + item.weightAddedStone) }}-->
		<!--									</span>-->
		<!--							</v-sheet>-->
		<!--						</td>-->
		<!--						<td-->
		<!--							class="text-end"-->
		<!--						>-->
		<!--							<v-sheet width="25"><span v-if="item.weightSpare">{{-->
		<!--									formatNum(item.weightSpare)-->
		<!--								}}</span></v-sheet>-->
		<!--						</td>-->
		<!--						<td-->
		<!--							class="text-end"-->
		<!--						>-->
		<!--							<div>-->
		<!--								{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}-->
		<!--							</div>-->
		<!--							<div-->
		<!--								class="d-flex flex-row align-center justify-end"-->
		<!--								v-if="item.weightRemainingMaterialAudit"-->
		<!--							>-->
		<!--								<v-icon-->
		<!--									size="x-small"-->
		<!--									icon="mdi-recycle-variant"-->
		<!--								/>-->
		<!--								:-->
		<!--								<span class=" font-weight-bold">{{-->
		<!--										formatNum(item.weightRemainingMaterialAudit)-->
		<!--									}}</span>-->
		<!--							</div>-->
		<!--						</td>-->
		<!--						<td class="text-end font-weight-bold">{{ formatNum(item.weightUpdate) }}</td>-->
		<!--						<td class="text-end">-->
		<!--								<span class="text-red font-weight-bold">{{-->
		<!--										formatNum(Math.abs(item.weightLoss))-->
		<!--									}}</span>-->
		<!--							<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>-->
		<!--						</td>-->
		<!--					</tr>-->
		<!--					</tbody>-->
		<!--				</table>-->
		<!--				<div class="py-2 font-weight-bold text-body-2">សរុប:</div>-->
		<!--				<table-->
		<!--					class="w-100"-->
		<!--					v-if="detail"-->
		<!--				>-->
		<!--					<thead>-->
		<!--					<tr>-->
		<!--						<th>-->
		<!--							{{ $t('quantity') + $t('entry') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('weightInit') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('weightSpare') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('weight') + $t('add') }}-->
		<!--						</th>-->
		<!--						-->
		<!--						<th>-->
		<!--							{{ $t('remain') + $t('jeweller') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('debris') + '♻' }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('weightUpdate') }}-->
		<!--						</th>-->
		<!--						<th>-->
		<!--							{{ $t('weightLoss') }}-->
		<!--						</th>-->
		<!--					</tr>-->
		<!--					</thead>-->
		<!--					<tbody>-->
		<!--					<tr>-->
		<!--						<td class="text-center">{{ indexDetails.length }}</td>-->
		<!--						<td class="text-center font-weight-bold">{{ formatNum(detail.weightInit) }}</td>-->
		<!--						<td class="text-center">{{ formatNum(detail.weightSpare) }}</td>-->
		<!--						<td class="text-center">{{-->
		<!--								formatNum(detail.weightAddedMaterial + detail.weightAddedStone)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center">{{-->
		<!--								formatNum(detail.weightRemainingMaterial + detail.weightRemainingStone)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center">{{-->
		<!--								formatNum(detail.weightRemainingMaterialAudit)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center font-weight-bold">{{-->
		<!--								formatNum(detail.weightUpdate)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center">-->
		<!--							<span v-if="detail.weightLoss < 0">{{ $t('over') }}</span>-->
		<!--							<span class="text-red font-weight-bold">{{-->
		<!--									formatNum(Math.abs(detail.weightLoss))-->
		<!--								}}</span>-->
		<!--						</td>-->
		<!--					</tr>-->
		<!--					</tbody>-->
		<!--					<tfoot>-->
		<!--					<tr>-->
		<!--						<td class="text-center">គិតសុទ្ធ(24k)</td>-->
		<!--						<td class="text-center font-weight-bold">{{ formatNum(detail.weightNetInit) }}</td>-->
		<!--						<td class="text-center">{{ formatNum(detail.weightNetSpare) }}</td>-->
		<!--						<td class="text-center">{{-->
		<!--								formatNum(detail.weightNetAddedMaterial)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center">{{-->
		<!--								formatNum(detail.weightNetRemainingMaterial)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center">{{-->
		<!--								formatNum(detail.weightNetRemainingMaterialAudit)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center font-weight-bold">{{-->
		<!--								formatNum(detail.weightNetUpdate)-->
		<!--							}}-->
		<!--						</td>-->
		<!--						<td class="text-center">-->
		<!--							<span v-if="detail.weightLoss < 0">{{ $t('over') }}</span>-->
		<!--							<span class="text-red font-weight-bold">{{-->
		<!--									formatNum(Math.abs(detail.weightNetLoss))-->
		<!--								}}</span>-->
		<!--						</td>-->
		<!--					</tr>-->
		<!--					</tfoot>-->
		<!--				</table>-->
		<!--				<div-->
		<!--					class="d-none d-print-block"-->
		<!--					style="position: fixed; bottom: 0; left: 0; padding-top: 5px"-->
		<!--				>-->
		<!--					x {{ indexDetails?.length }} បញ្ជី-->
		<!--				</div>-->
		<!--				<div-->
		<!--					class="text-center d-none d-print-block"-->
		<!--					style="position: fixed; bottom: 0; right: 0"-->
		<!--					v-if="statementVia"-->
		<!--				>-->
		<!--					{{ $t(statementVia.title) }}៖ &nbsp;-->
		<!--					<v-chip-->
		<!--						v-if="statementVia?.value"-->
		<!--						size="small"-->
		<!--						color="primary"-->
		<!--					>{{ statementVia?.value }}-->
		<!--					</v-chip>-->
		<!--					<span v-if="statementVia?.entryNumber">({{ statementVia?.entryNumber }})</span>-->
		<!--				</div>-->
		<!--			</div>-->
		<!--			<div>{{ materialNetRecord }}</div>-->
		<!--		</v-card-text>-->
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