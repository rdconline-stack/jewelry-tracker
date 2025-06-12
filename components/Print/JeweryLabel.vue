<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>()
</script>

<template>
	<UtilDialogCard
		title="Print Label!"
		icon="tag"
	>
		<div id="printLabel">
			<div
				class="d-flex flex-column fill-height justify-center align-start pa-1"
			>
				<span class="font-weight-bold">{{ item.code }}</span>
				<span>
					ទម្ងន់: <b>{{ formatNum(item.updatedWeight) }}</b>
				</span>
				<span>ទឹក: {{ item.materialCode }}-{{ item.netLevel }}%</span>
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