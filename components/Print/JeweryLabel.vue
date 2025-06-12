<script
	setup
	lang="ts"
>
</script>

<template>
	<UtilDialogCard
		title="label"
		icon="tag"
	>
		<div id="printLabel">
			<div
				class="d-flex flex-column align-start pa-1"
			>
				<span class="font-weight-bold">RDH2333-SE-12</span>
				<span>
					W:344
				</span>
				<span>K-70%</span>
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
div {
	@media print {
		font-size: 9px;
		
	}
}

</style>