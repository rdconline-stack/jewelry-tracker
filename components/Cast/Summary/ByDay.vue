<script
	setup
	lang="ts"
>
const prop = defineProps<{
	event: any
}>();
const emit = defineEmits<{
	(e: 'selected'): void;
	(e: 'input:debris'): void
}>();
const isExpand = defineModel<boolean>('expand', {
	default: false
})
</script>

<template>
	<div
		class="text-body-2 cursor-pointer px-1 pb-1"
	>
		<div class="d-flex flex-row justify-space-between">
			<div class="d-flex flex-column flex-fill px-1 ga-1">
				<div class="d-flex flex-row align-center justify-space-between">
					<span>{{ $t('quantity') }}:</span>
					<v-chip
						prepend-icon="$fire"
						variant="flat"
						size="small"
						color="warning"
						class="font-weight-bold"
					>x{{ event.count.entryCount }}
					</v-chip>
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
					<div class="font-weight-bold text-primary">{{ formatNum(event.cast.cut) }}</div>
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
		<table class="w-100">
			<thead>
			<tr>
				<th></th>
				<th class="text-center">
					ដុំ
					<v-icon
						size="x-small"
						icon="$return"
					/>
				</th>
				<th class="text-end">
					{{ $t('debris') }}
					<v-icon
						size="x-small"
						icon="$debris"
					/>
				</th>
				<th class="text-end ">{{ $t('loss') }}</th>
			</tr>
			</thead>
			<tbody>
			<tr>
				<td>{{ $t('cst') }} :</td>
				<td class="text-end">
					<v-btn
						color="accent"
						rounded
						variant="tonal"
						size="small"
						text="បញ្ជូលដុំ"
						@click="emit('input:debris')"
					/>
				</td>
				<td class="text-end">
					{{ formatNum(event.cast.debris) }}
				</td>
				<td class="text-end text-error">
					{{ formatNum(event.cast.loss) }}
				</td>
			</tr>
			<tr>
				<td>{{ $t('jeweller') }} :</td>
				<td
					class="text-end"
				>
				</td>
				<td
					height="28"
					class="text-end"
				>
					{{ formatNum(event.entry.remainingMaterial) }}
				</td>
				<td class="text-end text-error">
					{{ formatNum(event.entry.loss) }}
				
				</td>
			</tr>
			</tbody>
			<tfoot>
			<tr>
				<td
					class="border-top-row"
					height="40"
				></td>
				<td
					class="text-end border-top-row font-weight-bold"
				>
				</td>
				<td
					class="text-end border-top-row font-weight-bold"
				>
					{{ formatNum(event.cast.debris + event.entry.remainingMaterial) }}
				</td>
				<td class="text-end border-top-row text-error font-weight-bold">
					{{ formatNum(event.cast.loss + event.entry.loss) }}
				</td>
			</tr>
			</tfoot>
		</table>
		<div class="pa-2 bg-success-light d-flex flex-row justify-space-between align-center">
			<b>ទម្ងន់បញ្ចប់៖</b>
			<v-chip
				variant="flat"
				label
				:color="colorPercent(event.count.jewelryFinished/event.count.jewelryCount * 100)"
				class="text-body-1 font-weight-bold "
				prepend-icon="$check"
			>
				{{ formatNum(event.final) }}
			</v-chip>
		</div>
	</div>

</template>

<style scoped>
.border-top-row {
	border-top: black 1px solid;
}
</style>