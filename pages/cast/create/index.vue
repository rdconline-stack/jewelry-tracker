<script
	setup
	lang="ts"
>
import type {Header} from '~/types/type';
import {CastFormCreateWax, CastUtilEditCheck} from "#components";
import {useArrayMap, useToNumber} from "@vueuse/core";
import type {CastDetail} from '~/types/cast';

const isEdited = ref<boolean>(false)
const id = computed(() => {
	const idQuery = useRoute().query.id;
	isEdited.value = !!idQuery;
	return idQuery;
})

const selectedItems = ref<any[]>([]);
const selectedItem = ref<any>();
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
		sortable: false,
		value: (item: any) => {
			return (item.code || item.jewelryCode)
		}
	},
	{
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
const loading = ref(false)
const detail = ref<CastDetail | undefined>();
const items = ref<any[]>()
const eventAndProp = shallowRef({
	prop: {},
	event: {}
});
const refObtainComponent = ref<any>();
const isAdd = ref<boolean>();
const selectedIndex = ref<number | null>(null)
const loadingEdit = ref(false);

const updateSelected = (item: any) => {
	if (isEdited.value) {
		isAdd.value = true
		selectedItem.value = item;
		componentType.value = CastUtilEditCheck;
		eventAndProp.value = {
			prop: {
				jewelryCode: selectedItem.value.code,
				avatarUrl: selectedItem.value.photoUrl,
				title: $t('askAddIntoCast'),
				isAdd: isAdd.value,
				icon: '$last'
			},
			event: {
				close: closeDialog,
			}
		}
		dialog.value = true;
	} else {
		selectedItems.value.push({...item});
	}
};
const remove = (index: number, item: any) => {
	if (isEdited.value) {
		isAdd.value = false
		selectedItem.value = item;
		selectedIndex.value = index
		componentType.value = CastUtilEditCheck;
		eventAndProp.value = {
			prop: {
				jewelryCode: selectedItem.value.jewelryCode,
				avatarUrl: selectedItem.value.photoUrl,
				title: $t('askAddIntoCast'),
				isAdd: isAdd.value,
				icon: '$first'
			},
			event: {
				close: closeDialog
			}
		}
		dialog.value = true;
	} else {
		selectedItems.value.splice(index, 1);
	}
}

const waxForm = () => {
	const itemsById = useArrayMap(selectedItems.value, element => element.id);
	componentType.value = CastFormCreateWax;
	eventAndProp.value = {
		prop: {
			items: itemsById.value,
			materialCode: selectedItems.value[0].materialCode,
			netLevel: selectedItems.value[0].netLevel,
			detail: detail.value,
		},
		event: {
			off: closeDialog
		}
	}
	dialog.value = true;
}
const closeDialog = (event: any) => {
	if (event) {
		routeBack();
	}
	dialog.value = false;
}
const routeBack = () => {
	navigateTo({
		name: 'cast'
	})
};
const fetchCastDetail = async () => {
	if (id.value) {
		detail.value = await useCast().findById(useToNumber(<string>id.value).value);
	}
}
const fetchItemCast = async () => {
	loading.value = true
	selectedItems.value = []
	if (id.value) {
		items.value = await useCast().listDetailById(useToNumber(<string>id.value).value);
	}
	items.value?.forEach(element => {
		selectedItems.value.push({...element})
	})
	loading.value = false;
}
const onUpsert = async () => {
	loadingEdit.value = true
	const res = await useCast().upsertDetail({
		castId: id.value,
		jewelryId: selectedItem.value.jewelryId,
		status: isAdd.value ? 'wax' : 'deleted',
		note: null,
	});
	if (res) {
		dialog.value = false
		if (!isAdd.value && selectedIndex.value != null) {
			selectedItems.value.splice(selectedIndex.value, 1);
		} else if (isAdd.value) {
			selectedItems.value.push({...selectedItem.value});
		}
		await refObtainComponent.value.fetchItem();
	}
	loadingEdit.value = false
}
onMounted(() => {
	watchEffect(() => {
		if (id.value) {
			fetchCastDetail();
			fetchItemCast();
			refObtainComponent.value.fetchItem();
			isEdited.value = true
		} else {
			selectedItems.value = [];
			isEdited.value = false;
			detail.value = undefined;
		}
	})
})
useAsyncData('castEstimate', () => useCast().listEstimate());
</script>

<template>
	<!--<editor-fold desc="Toolbar">-->
	<div
		:class="[
			'pa-1 d-flex flex-row justify-space-between align-center',
			isEdited ? 'bg-orange-lighten-5' : 'bg-red-lighten-5 text-indigo-darken-3'
		]"
	>
		<v-btn
			class="font-weight-bold"
			variant="tonal"
			prepend-icon="mdi-arrow-left"
			rounded
			:text="$t('back') + $t('table')"
			@click="routeBack"
		/>
		<div class="font-weight-bold">
			<v-icon :icon="isEdited ? 'mdi-square-edit-outline' : 'mdi-new-box'"></v-icon>
			{{ isEdited ? $t('edit') : $t('create') }}
			{{ $t('setupWax') }}
		</div>
		<div class="d-flex flex-row align-center ga-2">
			<template v-if="isEdited">
				<v-chip
					elevation="5"
					variant="elevated"
					color="indigo"
				>{{ detail?.remark }}
				</v-chip>
				<span>{{ detail?.entryNumber }}</span>
			</template>
		</div>
	</div>
	<!--</editor-fold>-->
	<v-divider/>
	<div class="d-flex flex-row">
		<!--<editor-fold desc="Obtain">-->
		<CastTableObtainableToCast
			:isEdited
			class="flex-fill fill-height"
			ref="refObtainComponent"
			:selectedItems
			@selected="updateSelected"
		/>
		<!--</editor-fold>-->
		<v-sheet
			width="1000"
			class="border-s"
		>
			<!--<editor-fold desc="SelectedItem list">-->
			<v-data-table-virtual
				:height="$vuetify.display.height - 200"
				:headers="headers"
				:items="selectedItems"
				fixed-header
			>
				<template #top>
					<div class="d-flex flex-row justify-space-between align-center ga-2 pa-1 bg-indigo">
						<v-icon
							class="ma-2"
							icon="mdi-tree-outline"
						/>
						<strong class=" text-body-1 font-weight-bold"> x {{ selectedItems.length }}</strong>
						<v-spacer/>
						<v-alert
							density="compact"
							v-if="selectedItems.length > 0"
						>
							<template #prepend>
								<v-icon
									icon="mdi-alert-box-outline"
									color="error"
									class="pr-2"
								/>
								<div class="text-error">
									{{ $t('canAddOnlyMaterial') }}:
								</div>
							</template>
							<template #append>
								<UtilMaterialView
									size="small"
									:code="selectedItems[0].materialCode"
									:level="selectedItems[0].netLevel"
								/>
							</template>
						</v-alert>
					</div>
					<v-divider/>
				</template>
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
				<template #item.action="{index, item}">
					<v-btn
						:disabled="isEdited && selectedItems.length === 1"
						variant="text"
						icon="mdi-close-circle-outline"
						@click="remove(index , item)"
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
			<!--</editor-fold>-->
		</v-sheet>
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<!--<editor-fold desc="Components">-->
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		>
			<template #edit>
				<v-btn
					variant="elevated"
					:color="isAdd ? 'indigo' : 'warning'"
					@click="onUpsert"
					:loading="loadingEdit"
					:disabled="loadingEdit"
				>
					{{ isAdd ? $t('add') : $t('remove') }}
				</v-btn>
			</template>
		</component>
		<!--</editor-fold>-->
	</v-dialog>
	<v-overlay
		:model-value="loading"
		class="align-center justify-center"
	>
		<v-progress-circular
			color="primary"
			size="64"
			indeterminate
		></v-progress-circular>
	</v-overlay>
</template>

<style scoped>

</style>