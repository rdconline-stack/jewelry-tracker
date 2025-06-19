<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>()
const symbol = ref<string[]>(['O', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'])
const netLevelSymbol = computed(() => {
	const netLevelString = prop.item.netLevel.toString()
	return symbol.value[netLevelString[0]] + symbol.value[netLevelString[1]] + (symbol.value[netLevelString[2]] || '')
})
</script>

<template>
	<UtilDialogCard
		title="Print Label!"
		icon="tag"
	>
		<v-sheet
			id="printLabel"
		>
			<div class="fill-height d-flex flex-column align-start justify-center pt-1">
				<div>{{ item.code }}</div>
				<span>{{ netLevelSymbol }}</span>
				<div>
					W: <b>{{ formatNum(item.updatedWeight) }}</b>
				</div>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				text="print"
				append-icon="mdi-printer"
				@click="printElement('printLabel')"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>
div, span, b {
	@media print {
		font-size: 8px;
	}
}

</style>