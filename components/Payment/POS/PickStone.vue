<script
	setup
	lang="ts"
>
const props = defineProps<{ stones: any[] }>()

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'submit', stones: any[]): void;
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
onMounted(() => {
	stones.value = props.stones;
})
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
					width="860"
				>
					<InventoryStoneStocks
						:minus-height="400"
						:carts="stones"
						@selected="selectItem"
					/>
				</v-sheet>
				<PaymentTableStoneSell
					height="545"
					v-model="stones"
				/>
			</div>
			<template #submit>
				<v-btn
					variant="flat"
					append-icon="mdi-check"
					text="ok"
					@click="emit('submit',stones)"
				/>
			</template>
		</UtilDialogCard>
		<v-dialog
			v-model="dialog"
			persistent
		>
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