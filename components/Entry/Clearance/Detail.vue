<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	id: number
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>()
const {
	data,
	status
} = useLazyAsyncData('statementById', async () => await useEntry().findStatementById({id: prop.id}));
const details = computed(() => {
	if (status.value == 'success') {
		return data.value.details
	}
	return []
});
const print = () => {
	printElement('paperClosesDetail')
};
</script>

<template>
	<v-card>
		<v-card-text class="pa-2 overflow-y-auto text-body-2">
			<div id="paperClosesDetail">
				<div
					v-if="status === 'success' && data"
					class="d-flex flex-row justify-space-between text-body-2"
				>
					<div class="text-body-2 d-flex flex-column align-start">
						<div>
							<v-icon icon="mdi-printer"/>
							: {{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A').value }}
						</div>
						<div>
							កាលបរិច្ឆេទបង្កើត៖
							: {{ useDateFormat(data?.createdAt, 'DD/MM/YYYY hh:mm A').value }}
						</div>
					</div>
					<div class="text-body-2 d-flex flex-column align-end">
						<div>{{ data.statementNumber }}</div>
						<div>
							បង្កើតដោយ៖ <b>{{ data.createdByProfile?.firstname }} {{
								data.createdByProfile?.lastname
							}} </b>
						</div>
					</div>
				</div>
				<div class="text-center font-weight-bold text-body-2 py-2">បិទបញ្ជីជាង</div>
				<table class="w-100">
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
							{{ $t('category') }}
						</th>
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
					<tr
						v-for="(item, index) in details"
						:key="item.name"
					>
						<td
							width="20"
							class="text-center"
						>{{ index + 1 }}.
						</td>
						<td>
							<div>{{ item.entryNumber }}</div>
							<div class="text-caption font-weight-bold">
								<div class="text-caption font-weight-bold">
									{{ useDateFormat(item.closableUpdatedAt, 'DD/MM/YY').value }}
								</div>
							</div>
						</td>
						<td>
							<LogicEntryCategory
								:id="item.entryCategoryId"
								#default="{title}"
							>
								<span>{{ title }}</span>
							</LogicEntryCategory>
						</td>
						<td class="text-center">{{ item.jewelryTotalCount }}</td>
						<td class="font-weight-bold">{{ formatNumber(item.weightInit) }}</td>
						<td class="text-center">{{ formatNumber(item.weightSpare) }}</td>
						<td class="text-center">{{
								formatNumber(item.weightAddedMaterial + item.weightAddedStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(item.weightRemainingMaterial + item.weightRemainingStone)
							}}
						</td>
						<td class="text-center">{{ formatNumber(item.weightRemainingMaterialAudit) }}</td>
						<td class="text-end font-weight-bold">{{ formatNumber(item.weightUpdate) }}</td>
						<td class="text-end"><span v-if="item.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{ formatNumber(Math.abs(item.weightLoss)) }}</span>
						</td>
					</tr>
				</table>
				<div class="py-2 font-weight-bold text-body-2">សរុប:</div>
				<table
					class="w-100"
					v-if="data"
				>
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
					<tr>
						<td class="text-center">{{ data.jewelryTotalCount }}</td>
						<td class="text-center font-weight-bold">{{ formatNumber(data.weightInit) }}</td>
						<td class="text-center">{{ formatNumber(data.weightSpare) }}</td>
						<td class="text-center">{{
								formatNumber(data.weightAddedMaterial + data.weightAddedStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(data.weightRemainingMaterial + data.weightRemainingStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(data.weightRemainingMaterialAudit)
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								formatNumber(data.weightUpdate)
							}}
						</td>
						<td class="text-center">
							<span v-if="data.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									formatNumber(Math.abs(data.weightLoss))
								}}</span>
						</td>
					</tr>
					<tr>
						<td class="text-center">គិតសុទ្ធ(24k)</td>
						<td class="text-center font-weight-bold">{{ formatNumber(data.weightNetInit) }}</td>
						<td class="text-center">{{ formatNumber(data.weightNetSpare) }}</td>
						<td class="text-center">{{
								formatNumber(data.weightNetAddedMaterial)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(data.weightNetRemainingMaterial)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(data.weightNetRemainingMaterialAudit)
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								formatNumber(data.weightNetUpdate)
							}}
						</td>
						<td class="text-center">
							<span v-if="data.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									formatNumber(Math.abs(data.weightNetLoss))
								}}</span>
						</td>
					</tr>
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
		page-break-inside: avoid;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>