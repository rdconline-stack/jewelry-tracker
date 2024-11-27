<script
	setup
	lang="ts"
>
//@ts-ignore
const invoiceId = computed<number>(() => useRouter().currentRoute.value.params.id);
</script>

<template>
	<div class="d-flex flex-row pa-1 ga-1">
		<v-sheet
			:height="$vuetify.display.height - 105"
			width="800"
			border
			rounded
			class="pa-2 d-flex flex-column justify-space-between"
		>
			
			<GemStonePosPrintTemplate
				:id="invoiceId"
				#default="{print}"
			>
				<div>
					<v-divider></v-divider>
					
					<div class="d-flex flex-row justify-space-between pt-2 pb-0">
						<v-spacer/>
						<UtilBtnSubmit
							:text="$t('print')"
							append-icon="mdi-printer"
							@submit="print"
						/>
					</div>
				</div>
			</GemStonePosPrintTemplate>
		</v-sheet>
		<div class="flex-fill">
		
		</div>
	
	</div>
</template>

<style scoped>

</style>