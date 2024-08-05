<script setup lang="ts">
import {POSFormSetItem} from "#components";
import type {Product} from "~/types/inventory";
import type {CartItem, MaterialRate} from "~/types/pos";

const items = ref<CartItem[]>([]);
const dialog = ref(false);
const materialRates = ref<MaterialRate[]>([
	{
		materialCode: 'K',
		bid: 2335,
		bidPercent: 0.1,
		ask: 2936,
		askPercent: 0.2
	},
	{
		materialCode: 'S',
		bid: 25,
		bidPercent:  -0.2,
		ask: 45,
		askPercent: 0.5
	}
]);
const currentMaterialRateFound = ref<number>(2450)
const componentType = shallowRef();

const eventProp = shallowRef({
	event: {},
	prop: {}
});
const activeSelectedItem = (item: Product) => {
	componentType.value = POSFormSetItem;
	eventProp.value ={
		prop: {
			item: item,
			currentMaterialRate: currentMaterialRateFound.value
		},
		event: {
			close: closeDialog,
			add: addItem
		}
	}
	dialog.value = true
};
const closeDialog = () => {
	dialog.value = false
}
const addItem = (cartItem: CartItem) => {
	items.value.push({...cartItem})
	dialog.value = false
}
const remove = (index: number) => {
	items.value.splice(index,1);
}

</script>

<template>
	<div class="d-flex flex-row">
		<div class="flex-fill">
			<POSTableObtainable>
				<template #action="{item}">
					<v-btn
						rounded
						append-icon="mdi-note-plus-outline"
						:text="$t('pick')"
						@click="activeSelectedItem(item)"
					/>
				</template>
			</POSTableObtainable>
		</div>
		<v-sheet border width="800">
			<POSTableCarted
				:items
				@remove="remove"
			>
				<div class="d-flex flex-row pa-2 ga-2">
					<v-spacer />
					<v-chip variant="text" v-for="materialRate in materialRates" label>
						<b>{{ materialRate.materialCode }}</b>:
						<v-icon color="indigo" icon="mdi-arrow-up" />
						<b class="text-indigo">{{materialRate.ask}}</b> ({{materialRate.askPercent}}%)
						<v-icon color="red" icon="mdi-arrow-down" />
						<b class="text-red">{{materialRate.bid}}</b> ({{materialRate.bidPercent}}%)
					</v-chip>
				</div>
			</POSTableCarted>
		</v-sheet>
	</div>
	<v-dialog
		persistent
		v-model="dialog"
		width="auto"
		no-click-animation
	>
		<component
			:is="componentType"
			v-bind="eventProp.prop"
			v-on="eventProp.event"
			/>
			
	</v-dialog>
</template>

<style scoped>

</style>