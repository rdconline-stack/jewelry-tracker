<script
	setup
	lang="ts"
>
const props = withDefaults(
	defineProps<{
		height?: string,
		onlyView?: boolean
	}>(), {
		height: 'auto',
		onlyView: false,
	}
)
const emit = defineEmits<{
	(e: 'remove', index: number): void
}>();
const stones = defineModel({
	default: []
})


const headers = computed(() => {
	const d = [
		{
			width: 30,
			title: 'index'
		},
		{
			width: 230,
			title: 'stoneItem'
		},
		{
			width: 40,
			title: 'quantity'
		},
		{
			width: 40,
			title: 'unit'
		},
		{
			width: 60,
			title: 'unitPrice'
		},
		{
			width: 80,
			title: 'total'
		},
	];
	return props.onlyView ? d : d.concat({
		width: 50,
		title: ''
	})
})
const totalByUnit = computed(() => {
	const units = [...new Set((stones.value ?? []).map(s => s.unit))];
	return units.map(unit => {
		const filtered = (stones.value ?? []).filter(s => s.unit === unit);
		const sum = sumKeys(filtered, ['quantity']);
		const price = sumKeys(filtered, ['total']);
		return {
			title: unit,
			price,
			value: sum
		};
	});
});

</script>

<template>
	<div class="d-flex flex-column justify-end align-end">
		<v-table
			fixed-header
			fixed-footer
			hover
			:height
			class="border ml-1 rounded"
			density="compact"
		>
			<thead>
			<tr>
				<template v-for="h in headers">
					<th
						class="font-weight-bold text-center"
						:class="h.title==='total' ? 'text-end':''"
					>
						<v-sheet
							:min-width="h.width"
							:max-width="h.width"
						>
							{{ $t(h.title) }}
						</v-sheet>
					</th>
				</template>
			</tr>
			</thead>
			<tbody>
			<template
				v-if="stones.length > 0"
			>
				<tr v-for="(item, index) in stones">
					<td class="text-center">{{ index + 1 }}</td>
					<td>
						<InventoryCardItem
							width="230"
							:item
						/>
					</td>
					<td class="text-center">{{ formatNum(item.quantity, 'standard', 2) }}</td>
					<td class="text-center">{{ item.unit }}</td>
					<td class="text-center">{{ formatCurrency(item.price, 'standard', 2) }}</td>
					<td class="text-end  text-primary">{{ formatCurrency(item.total, 'standard', 2) }}
					</td>
					<td v-if="!onlyView">
						<v-btn
							color="error"
							variant="text"
							icon="mdi-close"
							@click="emit('remove', index)"
						></v-btn>
					</td>
				</tr>
			</template>
			<template v-else>
				<tr>
					<td :colspan="headers.length">
						<UtilEmptyList image="/png/empty-data.png"/>
					</td>
				</tr>
			</template>
			</tbody>
		</v-table>
		<div
			class="d-flex flex-row align-center justify-end pa-2 ga-2"
		>
			<template v-for="(t, i) in totalByUnit">
				<div
					class="d-flex flex-row align-center text-body-2"
					:class="i==0? 'pr-4':''"
				>
					{{ t.title }}:
					<v-chip
						label
						size="small"
						color="primary"
					>x{{ formatNum(t.value, 'standard', 2) }}
					</v-chip>
					<span class="px-2">=</span>
					<span>{{ formatCurrency(t.price, 'standard', 2) }}</span>
					<span v-if="i==0">,</span>
				</div>
			</template>
			<div class="text-end">{{ $t('total') }}:</div>
			<div class="text-end font-weight-bold text-primary">{{
					formatCurrency(sumKeys(stones, ['total']), 'standard', 2) }}
			</div>
		</div>
	</div>
</template>

<style scoped>
</style>