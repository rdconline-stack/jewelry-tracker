<script
	setup
	lang="ts"
>

import {SettingJwCategoryForm} from "#components";

const {data, status, refresh} = await useLazyAsyncData('categories-jw', () => useJewelry().categories(true))
const items = computed(() => {
	let lists: any[] = [];
	if (data.value) {
		lists = data.value;
		lists = lists.sort((a: any, b: any) => b.parentId - a.parentId);
	}
	return lists;
});

const groupBy: any[] = [
	{
		key: 'parentId',
		order: 'asc',
	},
]
const parentCode = (parentId: number) => {
	const title = items.value.find(item => item.id === parentId).title;
	const counts = items.value.filter(item => item.parentId === parentId).length;
	return {
		title,
		counts,
	}
}
const dateState = ref<'created' | 'updated'>('updated');
const headers: readonly any[] = [
	{
		title: $t('code'),
		key: 'code',
		sortable: false,
		width: 100
	},
	{
		title: $t('title'),
		key: 'title',
		sortable: false,
		width: 300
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
		width: 60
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
		refresh()
	}
	dialog.value = false
	
}
</script>

<template>
	<v-data-table-virtual
		hover
		fixed-header
		:headers
		:group-by="groupBy"
		:items="items"
		:loading="status == 'pending'"
		:height="$vuetify.display.height - 70"
	>
		
		<template #group-header="{ item, columns, toggleGroup, isGroupOpen, index }">
			<tr>
				<td :colspan="columns.length">
					<div class="d-flex align-center">
						<v-btn
							:icon="isGroupOpen(item) ? '$expand' : '$next'"
							color="medium-emphasis"
							density="comfortable"
							size="small"
							variant="outlined"
							@click="toggleGroup(item)"
						></v-btn>
						<span class="ms-4">
							{{ parentCode(item.value).title }}
							<v-chip
								color="warning"
								size="small"
								variant="flat"
							>{{ parentCode(item.value).counts }}</v-chip></span>
					</div>
				</td>
			</tr>
		
		</template>
		<template #item.index="{index}">
			<span>{{ index + 1 }}</span>.
		</template>
		<template #loading>
			<UtilLoading
				color="primary"
				text="Getting category!"
			/>
		</template>
		<template #item.parentId="{value}">
			<div v-if="value">
				{{ parentCode(value).title }}
			</div>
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