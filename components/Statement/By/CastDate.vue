<script
	lang="ts"
	setup
>
const props = defineProps<{
	value: any[];
	casts: any[]
}>();
</script>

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


<template>
	<table
		class="w-100"
	>
		<tbody>
		<template v-for="(c, i) in casts">
			<tr
				v-for="(item, index) in (value ?? []).filter(v=> v.id == c.castId)"
				:key="index"
			>
				<td
					v-if="index === 0"
					:rowspan="value.filter((it: any) => it.castId == c.castId).length + 1"
					class="text-center"
					width="20"
				>{{ i + 1 }}.
				</td>
				<td>
					<LogicEntryCategory
						:id="item.entryCategoryId"
						#default="{title}"
					>
						<v-sheet
							max-width="159"
							min-width="90"
						>
							<div class="font-weight-bold">{{ item.entryNumber }}</div>
							<span>{{ title }}</span>
						</v-sheet>
					</LogicEntryCategory>
				</td>
				<td class="text-center">{{ item.jewelryTotalCount }}</td>
				<td class="">{{ formatNum(item.weightInit) }}</td>
				<td class="text-end">
					<v-sheet width="30">
						<span v-if="item.weightAddedMaterial + item.weightAddedStone">
							+{{ formatNum(item.weightAddedMaterial + item.weightAddedStone) }}
						</span>
					</v-sheet>
				</td>
				<td
					class="text-end"
				>
					<v-sheet width="25">
						<span v-if="item.weightSpare">{{ formatNum(item.weightSpare) }}</span></v-sheet>
				</td>
				<td
					class="text-end"
				>
					<div>
						{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}
					</div>
					<div
						v-if="item.weightRemainingMaterialAudit"
						class="d-flex flex-row align-center justify-end"
					>
						<span class=" ">{{
								formatNum(item.weightRemainingMaterialAudit)
							}}</span>
						:
						<v-icon
							icon="mdi-recycle-variant"
							size="x-small"
						/>
					</div>
				</td>
				<td class="text-end ">{{ formatNum(item.weightUpdate) }}</td>
				<td class="text-end">
					<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>
					<span class="text-red ">
						{{
							formatNum(Math.abs(item.weightLoss))
						}}</span>
				</td>
			</tr>
			<!--<editor-fold desc="cast section">-->
			<tr
				class="font-weight-bold"
			>
				<td
					colspan="2"
				>
					<span class="font-weight-bold pl-2">
						{{ c.castEntryNumber }}</span>
					ពុម្ភ៖
					<v-chip
						color="primary"
						size="small"
						variant="flat"
					>{{ c.castRemark }}
					</v-chip>

					<UtilMaterialView
						size="small"
						class="font-italic font-weight-light"
						:code="c.materialCode"
						:level="c.netLevel"
					/>

				</td>
				<td class="text-center font-weight-bold">
					<HelpJsonObj :obj="c"/>
				</td>
				<td>{{ formatNum(c.weightInit) }}</td>
				<td class="text-end pr-2">
					{{ formatNum(c.weightAddedMaterial + c.weightAddedStone, 'standard', 0, true) }}
				</td>
				<td class="text-end">
					{{ formatNum(c.wegithSpare) }}
				</td>
				<td
				>
					<div class="text-end">
						{{
							formatNum(c.weightRemainingMaterial + c.weightRemainingStone)
						}}
					</div>
					<div
						class="d-flex flex-row align-center justify-end"
					>

						<v-icon
							icon="mdi-recycle-variant"
							size="x-small"
						/>
						:
						<span class="text-medium-emphasis">{{ formatNum(c.weightRemainingMaterialAudit) }}</span>
					</div>
				</td>
				<td
					class="text-end"
				>
					{{ formatNum(c.weightUpdate) }}
				</td>
				<td class="text-end text-error">
					{{ formattedWeight(c.weightLoss) }}
					<!--																		<span class="text-error">{{-->
					<!--																				formatNum(Math.abs(sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
					<!--																					'weightLoss')))-->
					<!--																			}}</span>-->
					<!--								<span-->
					<!--									v-if="sumArray(indexDetails.filter((item: any) => item.castId == castId),-->
					<!--																						'weightLoss') <0"-->
					<!--								>{{ $t('over') }}</span>-->
				</td>
			</tr>
			<!--</editor-fold>-->
		</template>
		</tbody>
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
	</table>
</template>