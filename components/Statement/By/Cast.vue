<script
	setup
	lang="ts"
>
const props = defineProps<{
	value: any;
}>()
</script>

<template>
	<table
		class="w-100"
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
			v-for="(item, index) in (<any[]>value || [])"
			:key="index"
		>

			<td
				width="20"
				class="text-center"
			>{{ index + 1 }}.
			</td>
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
			<td class="font-weight-bold">{{ formatNum(item.weightInit) }}</td>
			<td class="text-end">
					<span v-if="item.weightAddedMaterial + item.weightAddedStone">
						{{ formatNum(item.weightAddedMaterial + item.weightAddedStone, 'standard', 0, true) }}
					</span>
			</td>
			<td
				class="text-end"
			>

				<v-sheet width="25"><span v-if="item.weightSpare">{{
						formatNum(item.weightSpare)
					}}</span></v-sheet>
			</td>
			<td
				class="text-end"
			>
				<div class="font-weight-bold text-primary">
					{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}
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
					<span class=" ">{{
							formatNum(item.weightRemainingMaterialAudit)
						}}</span>
				</div>
			</td>
			<td class="text-end font-weight-bold">{{ formatNum(item.weightUpdate) }}</td>
			<td class="text-end">
				<span class="text-red ">{{ formattedWeight(item.weightLoss) }}</span>
			</td>
		</tr>
		</tbody>
	</table>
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