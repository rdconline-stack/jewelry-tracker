<script
	setup
	lang="ts"
>
const arraySelectedEntries = defineModel<any[]>('cart', {
	default: []
});

const mapEntries = computed(() =>
	arraySelectedEntries.value.flatMap((item) => item.entriesDetail)
)
</script>

<template>
	
	<v-table
		:height="$vuetify.display.height - 171"
		fixed-header
		fixed-footer
		width="100%"
		class="text-body-2 border-s border-black table-border"
	>
		<thead>
		<tr class="bg-indigo-lighten-5">
			<th width="10">{{ $t('index') }}</th>
			<th>{{ $t('entryNumber') }}</th>
			<th>{{ $t('init') }}</th>
			<th>{{ $t('add') }}</th>
			<th>{{ $t('spare') }}</th>
			<th
				class="text-accent text-center"
				width="110"
			>{{ $t('debris') }}
			</th>
			<th>{{ $t('update') }}</th>
			<th class="text-error">{{ $t('loss') }}</th>
			<th width="50"></th>
		</tr>
		</thead>
		<tbody>
		<template
			v-for="(cast, index) in arraySelectedEntries"
		>
			<!--region Entries-->
			<tr v-for="(entry, i) in cast.entriesDetail">
				<td
					class="text-center"
					:rowspan="cast.entriesDetail.length + 1"
					v-if="i === 0"
				
				>{{ index + 1 }}.
				</td>
				<td>
					<LogicEntryCategory
						:id="entry.categoryId"
						#="{title}"
					>
						<div>{{ title }}</div>
					</LogicEntryCategory>
					<div class="text-caption">{{ entry.entryNumber }}</div>
				</td>
				<td>{{ formatNum(entry.weightInit) }}</td>
				<td class="text-end pr-1">
					<span v-if="entry.weightAddedStone || entry.weightAddedMaterial">+{{
							formatNum(entry.weightAddedStone + entry.weightAddedMaterial)
						}}</span></td>
				<td class="pr-1 text-end"><span v-if="entry.weightSpare">{{ formatNum(entry.weightSpare) }}</span></td>
				<td>
					<div
						class="d-flex flex-column align-end pr-2"
						v-if="entry.weightRemainingMaterial"
					>
						<div>{{ formatNum(entry.weightRemainingMaterial) }}</div>
						<div>
							<v-icon
								size="small"
								icon="$debris"
							/>
							<span class="text-accent">:{{ formatNum(entry.weightRemainingMaterialAudit) }}</span>
						</div>
					</div>
				
				</td>
				<td class="text-end pr-1">
					{{ formatNum(entry.weightUpdate) }}
				</td>
				<td>
					<div class="d-flex flex-column align-end pr-1">
						<span
							v-if="entry.weightLoss < 0"
							class="text-medium-emphasis text-caption"
						>{{ $t('over') }}</span>
						<span class="text-error">{{ formatNum(Math.abs(entry.weightLoss)) }}</span>
					</div>
				</td>
				<td
					width="50"
					class="text-center px-2"
					:rowspan="cast.entriesDetail.length + 1"
					v-if="i === 0"
				>
					<v-btn
						variant="text"
						icon="mdi-close-circle-outline"
						@click="arraySelectedEntries.splice(index, 1)"
					/>
				</td>
			</tr>
			<!--endregion-->
			<tr class="font-weight-bold bg-grey-lighten-3">
				<td
					class="text-center bg-white"
					v-if="cast.entriesDetail.length == 0"
				
				>{{ index + 1 }}.
				</td>
				<td>
					<div class="d-flex flex-row ga-1">ពុម្ភលេខ: <b class="text-primary">{{ cast.remark }}</b><span
						class="font-weight-light text-caption text-medium-emphasis"
						v-if="cast.isComplement"
					>(គ្រឿងខ្វះសុទ្ធ)</span>
					</div>
					<div class="text-caption">{{ cast.entryNumber }}
						<UtilMaterialView
							size="small"
							:code="cast.materialCode"
							:level="cast.netLevel"
						/>
					</div>
				</td>
				<td>{{ formatNum(sumArray(cast.entriesDetail, 'weightInit')) }}</td>
				<td class="text-end pr-1 text-medium-emphasis">{{
						formatNum(sumArray(cast.entriesDetail, 'weightAddedMaterial') + sumArray(cast.entriesDetail, 'weightAddedStone'))
					}}
				</td>
				<td class="text-end pr-1 text-medium-emphasis">{{
						formatNum(sumArray(cast.entriesDetail, 'weightSpare'))
					}}
				</td>
				<td>
					<div class="d-flex flex-column align-end pr-1">
						<div>{{
								formatNum(sumArray(cast.entriesDetail, 'weightRemainingMaterial'))
							}}
						</div>
						<div>
							<v-icon
								size="small"
								icon="$debris"
							/>
							:
							<span class="text-medium-emphasis">{{
									formatNum(sumArray(cast.entriesDetail, 'weightRemainingMaterialAudit'))
								}}</span>
						</div>
					</div>
				</td>
				<td class="pr-1 text-end text-primary">
					{{ formatNum(sumArray(cast.entriesDetail, 'weightUpdate')) }}
				</td>
				<td class="pr-1 text-error text-end">
					{{ formatNum(sumArray(cast.entriesDetail, 'weightLoss')) }}
				</td>
				<td
					width="50"
					v-if="cast.entriesDetail.length == 0"
				></td>
			</tr>
		</template>
		<tr
			class="border-b"
			v-if="arraySelectedEntries.length == 0"
		>
			<td
				colspan="9"
			>
				<UtilEmpty/>
			</td>
		</tr>
		</tbody>
		<tfoot>
		<tr class="font-weight-bold bg-indigo-lighten-5">
			<td colspan="2">សរុប(x{{ mapEntries.length }})</td>
			<td>
				{{ formatNum(sumArray(mapEntries, 'weightInit')) }}
			</td>
			<td class="text-end pr-1 text-medium-emphasis">{{
					formatNum(sumArray(mapEntries, 'weightAddedMaterial') + sumArray(mapEntries, 'weightAddedStone'))
				}}
			</td>
			<td class="text-end pr-1 text-medium-emphasis">{{
					formatNum(sumArray(mapEntries, 'weightSpare'))
				}}
			</td>
			<td>
				<div class="d-flex flex-column align-end pr-1">
					<div>{{
							formatNum(sumArray(mapEntries, 'weightRemainingMaterial'))
						}}
					</div>
					<div>
						<v-icon
							size="small"
							icon="$debris"
						/>
						:
						<span class="text-medium-emphasis">{{
								formatNum(sumArray(mapEntries, 'weightRemainingMaterialAudit'))
							}}</span>
					</div>
				</div>
			</td>
			<td class="pr-1 text-end text-primary">
				{{ formatNum(sumArray(mapEntries, 'weightUpdate')) }}
			</td>
			<td class="pr-1 text-error text-end">
				{{ formatNum(sumArray(mapEntries, 'weightLoss')) }}
			</td>
			<td></td>
		</tr>
		</tfoot>
	</v-table>
</template>

<style scoped>
tr {
	border-left: 1px solid grey;
	
	border-collapse: collapse;;
}

th {
	font-weight: bolder;
	text-align: center;
}

td, th {
	
	border-collapse: collapse;;
	border-right: 1px solid grey;
	border-top: 1px solid grey;
}

</style>