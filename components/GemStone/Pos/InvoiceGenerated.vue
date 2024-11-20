<script
	setup
	lang="ts"
>

defineProps<{
	items: any[]
}>()
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2">
			{{ $t('fj') }}
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<div id="paperCloses">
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
						v-for="(item, index) in items"
						:key="item.name"
					>
						<td
							width="20"
							class="text-center"
						>{{ index + 1 }}.
						</td>
						<td>{{ item.entryNumber }}</td>
						<td>
							<LogicEntryCategory
								:id="item.categoryId"
								#default="{title}"
							>
								<span>{{ title }}</span>
							</LogicEntryCategory>
						</td>
						<td class="text-center">{{ item.totalCount }}</td>
						<td class="font-weight-bold">{{ item.weightInit }}</td>
						<td class="text-center">{{ item.weightSpare }}</td>
						<td class="text-center">{{ item.weightAddedMaterial + item.weightAddedStone }}</td>
						<td class="text-center">{{ item.weightRemainingMaterial + item.weightRemainingStone }}</td>
						<td class="text-center">{{ item.weightRemainingMaterialAudit }}</td>
						<td class="text-end font-weight-bold">{{ item.weightUpdate }}</td>
						<td class="text-end"><span v-if="item.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{ Math.abs(item.weightLoss) }}</span>
						</td>
					</tr>
				</table>
				<div class="py-2 font-weight-bold text-body-2">សរុប:</div>
				<table class="w-100">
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
						<td class="text-center">{{ totalSelected.quantityJW }}</td>
						<td class="text-center font-weight-bold">{{ totalSelected.weightInit }}</td>
						<td class="text-center">{{ totalSelected.weightSpare }}</td>
						<td class="text-center">{{
								totalSelected.weightAddedMaterial + totalSelected.weightAddedStone
							}}
						</td>
						<td class="text-center">{{
								totalSelected.weightRemainingMaterial + totalSelected.weightRemainingStone
							}}
						</td>
						<td class="text-center">{{
								totalSelected.weightRemainingMaterialAudit
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								totalSelected.weightUpdate
							}}
						</td>
						<td class="text-center">
							<span v-if="totalSelected.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									Math.abs(totalSelected.weightLoss)
								}}</span>
						</td>
					</tr>
				</table>
			</div>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose/>
			<v-spacer/>
			<UtilBtnSubmit @submit="console.log(items)"/>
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