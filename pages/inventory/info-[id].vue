<script setup lang="ts">
import {useToNumber} from "@vueuse/core";
import {InventoryFormImport} from "#components";

const id = computed(() => useToNumber(<string>useRoute().params.id)).value;
const dialog = ref(false);
const componentType = shallowRef()
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const activeImport = () => {
	componentType.value = InventoryFormImport
	eventAndProp.value = {
		prop: {
			id: id.value
		},
		event: {
			close: closeActive
		}
	}
	dialog.value = true
};
const refTable = ref();
const closeActive = (event: any) => {
	if (event) {
		refTable.value.fetchItem();
	}
	dialog.value = false
};
</script>

<template>
	<v-toolbar
		class="text-body-2"
		density="compact"
	>
		<template #prepend>
			<v-btn
				class="font-weight-bold"
				variant="tonal"
				rounded
				color="indigo"
				prepend-icon="mdi-arrow-left-circle"
				:text="$t('back')"
				@click="useRouter().back()"
			/>
		</template>
		<template #title>
			<div class="text-body-2 font-weight-bold">{{ $t('stockInformation') }}</div>
		</template>
		<template #append>
			<v-btn
				color="indigo"
				variant="flat"
				@click="activeImport"
			>{{ $t('import') }}
			</v-btn>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row">
		<div class="pa-1">
			<InventoryFormEdit
				:id
			/>
		</div>
		<div class="flex-fill pr-1 pt-1">
			<InventoryTableMovement
				ref="refTable"
				:id
			/>
		</div>
	</div>
	<v-dialog
		persistent
		width="auto"
		v-model="dialog"
	>
		<component
			:is="componentType"
			v-on="eventAndProp.event"
			v-bind="eventAndProp.prop"
		/>
	</v-dialog>
</template>

<style scoped>

</style>