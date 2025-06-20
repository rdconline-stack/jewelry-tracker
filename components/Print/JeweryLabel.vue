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
		<div
			id="printLabel"
		>
			<div class="d-flex flex-row align-center">
				<v-sheet
					class="d-flex flex-column align-start justify-center "
				>
					<div class="custom-width">{{ item.code }}</div>
					<span>{{ netLevelSymbol }}</span>
					<div>
						W: <b>{{ formatNum(item.updatedWeight) }}</b>
					</div>
				</v-sheet>
				<v-sheet
					class="d-flex flex-column align-start justify-center "
				>
					<div class="custom-width">{{ item.code }}</div>
					<span>{{ netLevelSymbol }}</span>
					<div>
						W: <b>{{ formatNum(item.updatedWeight) }}</b>
					</div>
				</v-sheet>
			
			</div>
		</div>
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

.custom-width {
	@media print {
		padding-top: 2px;
		width: 92px;
	}
}

</style>