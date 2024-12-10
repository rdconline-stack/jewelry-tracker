<script
	setup
	lang="ts"
>

import {GemStonePosInvoiceGenerated} from "#components";

const selectableItems = ref([]);

const dialog = ref(false);
const componentType = shallowRef();
const propAndEvent = shallowRef({
	event: {},
	prop: {}
});
const customer = ref({
	group: null,
	name: null,
})

const generateInvoice = () => {
	componentType.value = GemStonePosInvoiceGenerated;
	propAndEvent.value = {
		event: {
			close: (event: any) => {
				if (event) {
					selectableItems.value = []
				}
				dialog.value = false
			}
		},
		prop: {
			items: selectableItems.value
		}
	}
	dialog.value = true
};


const getTotalPrice = computed(() => {
	return formatNumber(selectableItems.value.reduce((acc, next) => acc + next.totalPrice, 0), 'standard', 2);
})
onMounted(() => {
	useStone().list();
	useStone().listShape()
})
</script>

<template>
	<div class="d-flex flex-row">
		<div class="flex-fill">
			<GemStonePosCurrentStock v-model:selected="selectableItems"/>
		</div>
		<v-sheet
			class="bg-indigo-lighten-5 pa-1 d-flex flex-column justify-space-between"
			min-width="750"
			max-width="750"
		>
			<GemStonePosSelectedList v-model:selected-items="selectableItems"/>
			<div class="bg-white pa-3 d-flex flex-row justify-space-between align-center">
				<div>
					{{ $t('total') }}: <b>${{ getTotalPrice }}</b>
				</div>
				<v-spacer/>
				<div>
					<v-btn
						@click="generateInvoice"
						height="45"
						variant="elevated"
						:disabled="selectableItems.length === 0"
						flat
						width="220"
						block
						color="success"
						append-icon="mdi-invoice-text-send"
						:text="$t('generateInvoice')"
					></v-btn>
				</div>
			</div>
		
		</v-sheet>
	</div>
	
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentType"
			v-bind="propAndEvent.prop"
			v-on="propAndEvent.event"
		>
		</component>
	</v-dialog>
</template>

<style scoped>

</style>