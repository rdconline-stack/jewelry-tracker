<script
	setup
	lang="ts"
>
const props = defineProps<{ items: any[] }>()

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'submit', stones: any[]): void;
}>();
const title = $t('addOnStoneSell');
const icon = 'diamond'
const dialog = ref(false);
const payload = ref<any>({});
const selectedStone = ref();
const arrStones = ref<any[]>([])
const selectItem = (e: any) => {
	if (e) selectedStone.value = e;
	dialog.value = true;
}


watch(() => props.items, (newValue: any[]) => {
	arrStones.value = [...newValue];
}, {
	deep: true,
	immediate: true,
})
</script>

<template>
	<PaymentStoneCart
		v-model:stones="arrStones"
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
						:carts="arrStones"
						@selected="selectItem"
					/>
				</v-sheet>
				<PaymentTableStoneSell
					height="545"
					:model-value="arrStones"
					@remove="remove"
				/>
			</div>
			<template #submit>
				<v-btn
					variant="flat"
					append-icon="mdi-check"
					text="ok"
					:disabled="arrStones.length === 0"
					@click="emit('submit',arrStones)"

				/>
			</template>
		</UtilDialogCard>
		<v-dialog
			v-model="dialog"
			persistent
		>
			<PaymentFormSaleStone
				:item="selectedStone"
				@close="dialog=false"
				@pick="e=>{
					add(e);
					dialog=false;
				}"
			/>
		</v-dialog>
	</PaymentStoneCart>
</template>

<style scoped>

</style>