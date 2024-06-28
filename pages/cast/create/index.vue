<script setup lang="ts">
import type {Header} from '~/types/type';

const router = useRouter();
const selectedItems = ref<any[]>([]);
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 15,
		sortable: false
	},
	{
		title: $t('code'),
		key: 'code',
		sortable: false
	},
	{
		title: $t('action'),
		key: 'action',
		align: 'end',
		sortable: false
	}
])
const updateSelected = (item: any) => {
	selectedItems.value.push({...item});
};
const remove = (index: any) => {
	selectedItems.value.splice(index, 1);
}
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
				:headers="headers"
				:items="selectedItems"
				fixed-header
			>
				<template #item.index="{index}">
					{{ index + 1 }}.
				</template>
				<template #top>
					<div class="d-flex flex-row justify-space-between align-center ga-2 pa-2">
						<v-icon
							class="ma-2"
							icon="mdi-tree-outline"
						/>
						<strong class="text-success"> x {{ selectedItems.length }}</strong>
						<v-spacer />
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
				<template #item.action="{index}">
					<v-btn
						variant="text"
						icon="mdi-close-circle-outline"
						@click="remove(index)"
					></v-btn>
				</template>
			</v-data-table-virtual>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>