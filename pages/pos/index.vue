<script setup lang="ts">
import {POSFormSetItem} from "#components";
import type {Product} from "~/types/inventory";
import type {CartItem, MaterialRate} from "~/types/pos";

const items = ref<any[]>([]);
const dialog = ref(false);
const materialRates = ref<MaterialRate[]>();
const currentMaterialRateFound = ref<number>(2450)
const componentType = shallowRef();
const cartedItems = ref<CartItem[]>([])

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
	dialog.value = false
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
			/>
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