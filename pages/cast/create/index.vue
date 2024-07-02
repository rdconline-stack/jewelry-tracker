<script setup lang="ts">
import type {Header} from '~/types/type';
import {CastFormCreateWax} from "#components";
import type {WaxSubmit} from "~/types/cast";
import {useArrayMap} from "@vueuse/core";

const router = useRouter();
const selectedItems = ref<any[]>([]);
const headers = ref<Header[]>([
	{
		title: '',
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: '',
		key: 'avatarUrl',
		sortable: false,
		width: 130
	},
	{
		title: '',
		key: 'code',
		sortable: false
	}, {
		title: '',
		key: 'material',
		sortable: false,
		width: 130
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false,
		width: 30
	}
]);
const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
})
const updateSelected = (item: any) => {
	selectedItems.value.push({...item});
};
const remove = (index: any) => {
	selectedItems.value.splice(index, 1);
}
const waxForm = () => {
	const itemsById = useArrayMap(selectedItems.value, element => element.id);
	componentType.value = CastFormCreateWax;
	eventAndProp.value = {
		prop: {
			items: itemsById.value,
			materialCode: selectedItems.value[0].materialCode,
			netLevel: selectedItems.value[0].netLevel,
		},
		event: {
			off: closeDialog
		}
	}
	dialog.value = true;
}
const closeDialog = (item: WaxSubmit) => {
	dialog.value = false;
	if (item) {
		router.back();
	}
}
useAsyncData('castEstimate', ()=> useCast().listEstimate());
</script>

<template>
	<div class="pa-1 d-flex flex-row justify-space-between align-center bg-blue-lighten-5">
		<v-btn
			class="font-weight-bold"
			variant="tonal"
			prepend-icon="mdi-arrow-left"
			rounded
			:text="$t('back') + $t('table')"
			@click="router.back()"
		/>
		<div class="font-weight-bold text-indigo-darken-3">
			{{ $t('create') + $t('setupWax') }}
		</div>
		<div></div>
	</div>
	<v-divider/>
	<div class="d-flex flex-row">
		<CastTableObtainableToCast
			class="flex-fill fill-height"
			:selectedItems
			@selected="updateSelected"
		/>
		<v-sheet

			width="1000"
			class="border-s"
		>
			<v-data-table-virtual
				:height="$vuetify.display.height - 200"
				:headers="headers"
				:items="selectedItems"
				fixed-header
			>
				<template #no-data>
					<UtilEmpty
						:opacity="50"
						image="/empty.png"
						:text="$t('emptyList')"
					/>
				</template>
				<template #item.index="{index}">
					{{ index + 1 }}.
				</template>
				<template #top>
					<div class="d-flex flex-row justify-space-between align-center ga-2 pa-2 bg-deep-orange-lighten-5">
						<v-icon
							class="ma-2"
							icon="mdi-tree-outline"
						/>
						<strong class="text-success text-body-1 font-weight-bold"> x {{ selectedItems.length }}</strong>
						<v-spacer/>
						<template v-if="selectedItems.length > 0">
							<v-icon icon="mdi-alert-box-outline" color="error"/>
							<div class="text-error">
								{{ $t('canAddOnlyMaterial') }}:
							</div>
							<UtilMaterialView
								:code="selectedItems[0].materialCode"
								:level="selectedItems[0].netLevel"
							/>
						</template>
					</div>
					<v-divider/>
				</template>
				<template #headers>
				</template>
				<template #item.avatarUrl="{value}">
					<div class="py-1">
						<UtilImage
							:src="value"
							:width="120"
							:height="80"
						/>
					</div>
				</template>
				<template #item.material="{item}">
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>

				</template>
				<template #item.action="{index}">
					<v-btn
						variant="text"
						icon="mdi-close-circle-outline"
						@click="remove(index)"
					></v-btn>
				</template>
				<template #bottom>
					<div class="mx-1">
						<v-btn
							block
							height="50"
							:disabled="selectedItems.length === 0"
							:text="$t('setupWax')"
							@click="waxForm"
						/>
					</div>
				</template>
			</v-data-table-virtual>
		</v-sheet>
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>