<script
	setup
	lang="ts"
>
function useSmartPrintChunking(options: {
	totalRows: number
	rowHeightPx?: number
	contentHeightMm?: number
}) {
	const {totalRows, rowHeightPx = 20, contentHeightMm = 110} = options

	// Convert px to mm (1px ≈ 0.264583mm)
	const rowHeightMm = rowHeightPx * 0.264583
	const chunkSize = Math.floor(contentHeightMm / rowHeightMm)

	const chunkedRows = computed(() => {
		const chunks: number[][] = []
		for (let i = 0; i < totalRows; i += chunkSize) {
			chunks.push(
				Array.from({length: chunkSize}, (_, j) => i + j).filter(n => n < totalRows)
			)
		}
		return chunks
	})

	return {
		chunkedRows,
		chunkSize,
		rowHeightMm,
		totalPages: computed(() => chunkedRows.value.length),
	}
}

const totalRows = 50
const {chunkedRows, totalPages} = useSmartPrintChunking({totalRows, rowHeightPx: 50, contentHeightMm: 120})


onMounted(() => {

})
</script>

<template>
	<div>
		<v-btn
			icon="mdi-printer"
			@click="printElement('printTest')"
		/>
	</div>
	<div id="printTest">
		<div
			v-for="(chunk, pageIndex) in chunkedRows"
			:key="pageIndex"
			class="print-container"
		>
			<table class="print-body">
				<tbody>
				<tr
					class="print-section"
					v-for="i in chunk"
					:key="i"
				>
					<td :height="50">{{ i + 1 }}.</td>
					<td>Sample Item</td>
				</tr>
				</tbody>
			</table>

			<div class="print-footer">
				<span v-if="pageIndex === totalPages - 1">Final page footer</span>
				<span v-else>Thank you for your business!</span>
			</div>
		</div>


	</div>
</template>

<style scoped>
@media print {
	.print-container {
		position: relative;
		page-break-after: always;
		padding-bottom: 30mm;
	}

	.print-footer {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		height: 30mm;
		background: #f8f8f8;
		padding: 5mm 10mm;
		font-weight: bold;
	}

	.print-section {
		page-break-inside: avoid;
	}
}

</style>