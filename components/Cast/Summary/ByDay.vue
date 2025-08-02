<script
	setup
	lang="ts"
>
const prop = defineProps<{
	event: any
}>();
const emit = defineEmits<{
	(e: 'selected:day', date: string): void
	(e: 'selected'): void;
	(e: 'input:debris'): void;
	(e: 'castDate:entries', date?: string): void;
}>();
</script>

<template>
	<div
		class="text-body-2 px-1 pb-1"
	>
		<div class="d-flex flex-row justify-space-between">
			<div class="d-flex flex-column flex-fill px-1 ga-1">
				<div class="d-flex flex-row align-center justify-space-between">
					<span>{{ $t('quantity') }}:</span>
					<v-badge
						:model-value="event.isReportClosed"
						content="ពិនិត្យរួច"
						floating
						color="success"
					>
						<v-chip
							@click="emit('selected:day', event.start)"
							prepend-icon="$fire"
							variant="flat"
							size="small"
							color="warning"
							class="font-weight-bold"
						>x{{ event.count.entryCount }}
						</v-chip>
					</v-badge>
				</div>
				<div class="d-flex flex-row align-center justify-space-between">
					<span>ទម្ងន់ចាក់:</span>
					<div>{{ formatNum(event.cast.actual) }}</div>
				</div>
				<div class="d-flex flex-row align-center justify-space-between">
					<span>ដើម:</span>
					<div>{{ formatNum(event.cast.root) }}</div>
				</div>
				<div class="d-flex flex-row align-center justify-space-between">
					<span>{{ $t('jw') }}:</span>
					<div class="text-primary">{{ formatNum(event.cast.jw) }}</div>
				</div>
				<div class="d-flex flex-row align-center justify-space-between">
					<span>កម្ទេចពុម្ភ:</span>
					<div class="text-accent">
						{{ formatNum(event.cast.debris) }}
					</div>
				</div>
			
			</div>
			<v-sheet
				width="100"
				class="d-flex flex-column align-center justify-center"
				@click="emit('selected')"
			>
				<CastActionProgressByDay
					:count="event.count"
					:value="event.count.jewelryFinished"
					:main="event.count.jewelryCount"
				/>
			</v-sheet>
		</div>
		<div class="d-flex flex-row align-center justify-space-between pl-1 ">
			<span>ដុំទទួល:</span>
			<v-spacer/>
			<div
				class="pa-1"
				:class="event.burned.materialCode ? 'border-dashed rounded border-sm bg-success-light' : ''"
			>
				<UtilMaterialView
					v-if="event.burned.materialCode"
					variant="tonal"
					size="small"
					:code="event.burned.materialCode"
					:level="event.burned.netLevel"
				>
				</UtilMaterialView>
				<v-btn
					rounded
					size="small"
					:class="event.burned.weightDebris ? 'font-weight-bold' : ''"
					:color="event.burned.weightDebris ? 'primary' : 'accent'"
					:variant="event.burned.weightDebris ? 'text' : 'flat'"
					@click="emit('input:debris')"
				>
					<template #default>
						<b>{{ event.burned.weightDebris || 'បញ្ជូលដុំ' }}</b>
					</template>
				</v-btn>
			</div>
		</div>
		<v-row
			dense
			no-gutters
			align="end"
			class="pa-1 ma-0"
		>
			<v-col cols="2">{{ $t('cut') }}:</v-col>
			<v-col
				cols="4"
				class="font-weight-bold text-primary"
				align="end"
			>{{ formatNum(event.cast.cut) }}
			</v-col>
			<v-col
				cols="6"
				class=" text-caption"
				align="end"
			><span>គ្រឿងខ្វះ៖</span>
				<span class="ml-1 text-primary-light">
					{{ formatNum(event.cast.cutComplement) }}
				</span>
			</v-col>
		</v-row>
		<table class="w-100 text-body-2">
			<thead>
			<tr>
				<th class="text-start">{{ $t('jeweller') }}</th>
				<th>{{ $t('complement') }}</th>
				<th class="text-end">
					{{ $t('stone') }}
					<v-icon
						size="x-small"
						icon="$stone"
					/>
				</th>
				<th class="text-end">{{ $t('material') }}
					<v-icon
						size="x-small"
						icon="$material"
					/>
				</th>
				<th class="text-end">{{ $t('total') }}</th>
			</tr>
			</thead>
			<tbody>
			<tr>
				<td>{{ $t('add') }} :</td>
				<td class="text-end">
					{{ formatNum(event.entry.complement) }}
				</td>
				<td class="text-end">
					{{ formatNum(event.entry.addedStone) }}
				</td>
				<td class="text-end">
					{{ formatNum(event.entry.addedMaterial) }}
				</td>
				<td class="text-end font-weight-bold pl-2">
					{{ formatNum(event.entry.complement + event.entry.addedMaterial + event.entry.addedStone) }}
				</td>
			</tr>
			<tr>
				<td>{{ $t('accept') }} :</td>
				<td class="text-end">
				
				</td>
				<td class="text-end">
					{{ formatNum(event.entry.remainingStone) }}
				</td>
				<td class="text-end">
					{{ formatNum(event.entry.remainingMaterial) }}
				</td>
				<td class="text-end font-weight-bold pl-2">
					{{ formatNum(event.entry.remainingMaterial + event.entry.remainingStone) }}
				</td>
			</tr>
			</tbody>
		</table>
		<v-divider/>
		<div class="d-flex flex-row text-body-2 align-center pa-2 ">
			<div>បាត់:</div>
			<v-chip
				size="x-small"
				class="font-weight-bold"
				color="error"
			>{{ formatNum(Math.abs(event.cast.loss + event.entry.loss)) }}
			</v-chip>
			<v-spacer/>
			<div>
				ពុម្ភ:
				<span
					class=" text-caption"
					v-if="event.cast.loss < 0"
				>លើស⚠</span>
				<span class="text-error px-1">{{ formatNum(Math.abs(event.cast.loss)) }}</span>
			</div>
			<div>
				ជាង:
				<span
					class=" text-caption"
					v-if="event.entry.loss < 0"
				>លើស⚠</span>
				<span class="text-error">{{ formatNum(Math.abs(event.entry.loss)) }}</span>
			</div>
		</div>
		<dev-only>
			<div class="d-flex flex-row align-center px-2 pb-2">
				<div>{{ $t('debris') }}</div>
				<v-spacer/>
				<div>សល់៖<b>{{ formatNum(event.statement.remainingMaterial) }}</b></div>
				<span
					v-if="event.statement.remainingMaterialAudit"
					class="px-1"
				>(<v-icon
					icon="$debris"
					size="x-small"
				/>: {{
						formatNum(event.statement.remainingMaterialAudit)
					}})</span>
			</div>
		</dev-only>
		<v-card
			variant="tonal"
			class="pa-2  d-flex flex-row justify-space-between align-center"
			:color="colorPercent(event.count.jewelryFinished/event.count.jewelryCount * 100)"
		>
			<span>ដំណើរការ៖</span>
			<div>
				{{ formatNum(0) }}
			</div>
			<v-divider vertical/>
			<span>បញ្ចប់៖</span>
			<div
				
				class=" font-weight-bold "
			>
				{{ formatNum(event.final) }}
			</div>
		</v-card>
		<v-btn
			block
			class="pa-3"
			@click="emit('castDate:entries')"
		>
			<div><b>{{ event.record.totalStatementEntryCount }}</b> /{{ event.record.totalEntryCount }}</div>
		</v-btn>
	</div>

</template>

<style scoped>

</style>