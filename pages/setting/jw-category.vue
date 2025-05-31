<script
	setup
	lang="ts"
>

import {SettingJwCategoryForm} from "#components";
import type {Header} from "~/types/type";

const {data, status} = await useLazyAsyncData('categories-jw', () => useJewelry().categories())
const items = computed(() => {
	let lists: any[] = [];
	if (data.value) {
		lists = data.value.value;
	}
	return lists
})

const dateState = ref<'created' | 'updated'>('updated');
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 40
	},
	{
		title: $t('init'),
		key: 'parentId',
		sortable: false
	},
	{
		title: $t('code'),
		key: 'code',
		sortable: false
	},
	{
		title: $t('title'),
		key: 'title',
		sortable: false
	},
	{
		title: $t('description'),
		key: 'description',
		fixed: true
	},
	{
		title: $t('strictAssemblyPhoto') + '📏',
		key: 'isStrictAssemblyPhoto',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('strictStonePhoto') + '💎',
		key: 'isStrictStonePhoto',
		sortable: false,
		align: 'center',
	},
	{
		key: 'date',
		sortable: false,
		align: 'end',
	},
	{
		key: 'action',
		sortable: false,
		align: 'end',
	},
]
const component = shallowRef()
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const dialog = ref(false);


const create = () => {
	component.value = SettingJwCategoryForm;
	eventAndProp.value = {
		prop: {
			title: $t('createJwCategory'),
			icon: 'plus-circle',
		},
		event: {
			close
		}
	}
	dialog.value = true
}
const update = (item: any) => {
	component.value = SettingJwCategoryForm;
	eventAndProp.value = {
		prop: {
			item,
			title: $t('editJwCategory'),
			icon: 'pencil-circle',
		},
		event: {
			close
		}
	}
	dialog.value = true
}
const close = (event: any) => {
	if (event) {
	
	}
	dialog.value = false
	
}
</script>

<template>
	<v-data-table-virtual
		hover
		fixed-header
		:headers
		:items="items"
		:loading="status == 'pending'"
		:height="$vuetify.display.height - 70"
	>
		<template #item.index="{index}">
			<span>{{ index + 1 }}</span>.
		</template>
		<template #loading>
			<UtilLoading
				color="primary"
				text="Getting category!"
			/>
		</template>
		<template #item.code="{value, item}">
			<v-chip
				class="font-weight-bold"
				:color="item.parentId  ? 'orange-accent-3' : 'primary'"
			>{{ value }}
			</v-chip>
		</template>
		<template #header.date>
			<div>
				<v-btn-toggle
					density="compact"
					border
					mandatory
					divided
					v-model="dateState"
				>
					<v-btn
						size="small"
						value="created"
						:text="$t('create')"
					/>
					<v-btn
						size="small"
						value="updated"
						:text="$t('edit')"
					/>
				</v-btn-toggle>
			</div>
		</template>
		<template #item.date="{item}">
			<div class="d-flex align-end justify-end">
				<UtilUserCreatedByProfile
					v-if="item[dateState+'ByProfile']"
					:item="item[dateState+'ByProfile']"
					:date="item[dateState+'At']"
				/>
			</div>
		</template>
		<template #item.description="{value}">
			<UtilNoteView
				:note="value || ''"
				:width="200"
			/>
		</template>
		<template #item.isStrictStonePhoto="{value}">
			<SettingCheck :value/>
		</template>
		<template #item.isStrictAssemblyPhoto="{value}">
			<SettingCheck :value/>
		</template>
		
		<template #header.action>
			<v-btn
				rounded
				text="create"
				append-icon="mdi-plus-circle"
				variant="tonal"
				@click="create()"
			/>
		</template>
		<template #item.action="{item}">
			<v-btn
				icon="mdi-pencil"
				variant="text"
				@click="update(item)"
			/>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>