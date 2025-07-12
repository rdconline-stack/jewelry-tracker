<script
	setup
	lang="ts"
>
const arraySelectedEntries = defineModel<any[]>('cart', {
	default: []
})
</script>

<template>
	<table
		width="100%"
		class="text-body-2"
	>
		<thead>
		<tr>
			<th>{{ $t('index') }}</th>
			<th>{{ $t('entryNumber') }}</th>
			<th>{{ $t('init') }}</th>
			<th>{{ $t('add') }}</th>
			<th>{{ $t('spare') }}</th>
			<th class="text-accent">{{ $t('debris') }}</th>
			<th>{{ $t('update') }}</th>
			<th class="text-error">{{ $t('loss') }}</th>
		</tr>
		</thead>
		<tbody>
		<template
			v-for="(cast, index) in arraySelectedEntries"
		>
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
					<div>{{ entry.entryNumber }}</div>
				</td>
				<td>{{ formatNum(entry.weightInit) }}</td>
				<td><span v-if="entry.weightAddedStone || entry.weightAddedMaterial">+{{
						formatNum(entry.weightAddedStone + entry.weightAddedMaterial)
					}}</span></td>
				<td><span v-if="entry.weightSpare">{{ formatNum(entry.weightSpare) }}</span></td>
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
				<td class="text-end pr-1 text-primary">
					{{ formatNum(entry.weightUpdate) }}
				</td>
				<td>
					<div class="d-flex flex-column align-end pr-2">
						<span class="text-error">{{ formatNum(entry.weightLoss) }}</span>
					</div>
				</td>
			</tr>
			<tr>
				<td>ពុម្ភលេខ: <b>{{ cast.remark }}</b></td>
				<td></td>
				<td></td>
				<td></td>
				<td></td>
				<td></td>
				<td></td>
			</tr>
		</template>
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

thead {
	@media print {
		page-break-inside: unset;
		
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