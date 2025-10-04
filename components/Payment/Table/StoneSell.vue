<script
	setup
	lang="ts"
>
const stones = defineModel({
	default: []
})

const headers = ['index', 'stoneItem', 'quantity', 'unit', 'unitPrice', 'total'];
</script>

<template>
	<v-table
		class="border ml-1 rounded"
		density="compact"
	>
		<thead>
		<tr>
			<template v-for="h in headers">
				<th class="text-center font-weight-bold">{{ $t(h) }}</th>
			</template>
		</tr>
		</thead>
		<tbody>
		<template v-for="(item, index) in stones">
			<tr>
				<td class="text-center">{{ index + 1 }}</td>
				<td width="230">
					<InventoryCardItem :item/>
				</td>
				<td class="text-center">{{ formatNum(item.quantity) }}</td>
				<td class="text-center">{{ item.unit }}</td>
				<td class="text-center">{{ formatCurrency(item.price, 'standard', 2) }}</td>
				<td class="text-end">{{ formatCurrency(item.total, 'standard', 2) }}</td>
			</tr>
		</template>
		</tbody>
	</v-table>
</template>

<style scoped>

</style>