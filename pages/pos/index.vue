<script setup lang="ts">
import type {ObtainableItem} from "~/types/pos";
import {POSFormSetItem} from "#components";

const items = ref<any[]>([]);
const dialog = ref(false);
const componentType = shallowRef();
const cartedItems = ref<ObtainableItem[]>([])
const eventProp = shallowRef({
	event: {},
	prop: {}
})
const activeSelectedItem = (item: ObtainableItem) => {
	componentType.value = POSFormSetItem;
	eventProp.value ={
		prop: {
			item: item
		},
		event: {
			close: closeDialog,
			add: addItem
		}
	}
	dialog.value = true
}
const closeDialog = () => {
	dialog.value = false
}
const addItem = (selectedItem: ObtainableItem) => {
	console.log(selectedItem);
	dialog.value = false
}

</script>

<template>
	<div class="d-flex flex-row">
		<div class="flex-fill">
			<POSTableObtainable>
				<template #action="{item}">
					<v-btn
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