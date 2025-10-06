<script
	setup
	lang="ts"
>
withDefaults(defineProps<{ height: string }>(), {
	height: 'auto',
})
const stones = defineModel({
	default: []
})

const headers = [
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
	{
		width: 50,
		title: ''
	}];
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
	<div class="d-flex flex-column">
		<v-table
			fixed-header
			fixed-footer
			:height
			class="border ml-1 rounded"
			density="compact"
		>
			<thead>
			<tr>
				<template v-for="h in headers">
					<th
						class="text-center font-weight-bold"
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
					<td class="text-end font-weight-bold text-primary">{{ formatCurrency(item.total, 'standard', 2) }}
					</td>
					<td>
						<v-btn
							color="error"
							variant="text"
							icon="mdi-close"
							@click="stones.splice(index, 1)"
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
						class="font-weight-bold"
					>x{{ formatNum(t.value, 'standard', 2) }}
					</v-chip>
					<span class="px-2">=</span>
					<b>{{ formatCurrency(t.price, 'standard', 2) }}</b>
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