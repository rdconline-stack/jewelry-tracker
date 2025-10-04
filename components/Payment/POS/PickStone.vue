<script
	setup
	lang="ts"
>

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'submit'): void;
}>();
const title = $t('addOnStoneSell');
const icon = 'diamond'
const dialog = ref(false);
const payload = ref<any>({});
const selectedStone = ref();
const stones = ref([]);
const selectItem = (e: any) => {
	if (e) selectedStone.value = e;
	dialog.value = true;
}
</script>

<template>
	<PaymentStoneCart
		v-model:stones="stones"
		#default="{ add, remove,reset}"
	>
		<UtilDialogCard
			:title
			:icon
			color="success"
			@close="emit('close')"
		>
			<div class="d-flex flex-row">
				<v-sheet
					width="1070"
				>
					<InventoryStoneStocks
						:minus-height="400"
						:carts="stones"
						@selected="selectItem"
					/>
				</v-sheet>
				<PaymentTableStoneSell
					v-model="stones"
				/>
			</div>
		</UtilDialogCard>
		<v-dialog v-model="dialog">
			<PaymentFormSaleStone
				:item="selectedStone"
				@pick="e=>{add(e); dialog=false;}"
				@close="dialog=false"
			/>
		</v-dialog>
	</PaymentStoneCart>
</template>

<style scoped>

</style>