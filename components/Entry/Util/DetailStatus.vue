<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	type?: 'select' | 'toggle';
}>(), {
	type: 'select'
})
const statuses = useEntry().detailStatuses();
const status = defineModel<string>('status');
</script>

<template>
	<v-select
		v-if="type=='select'"
		:label="$t('status')"
		:items="statuses"
		variant="outlined"
		density="comfortable"
		v-model="status"
		hide-details
		hide-no-data
		hide-selected
		clearable
	>
		<template #selection="{item}">
			<v-icon
				:color="item.raw.color"
				:icon="item.raw.icon"
			/>
			<div :class="['text-body-2 font-weight-bold pl-2', `text-${item.raw.color}`]">
				{{ item.raw.title }}
			</div>
		</template>
		<template #item="{item, props}">
			<v-list-item
				variant="text"
				:base-color="item.raw.color"
				v-bind="props"
				class="border-b"
			>
				
				<template #append>
					<v-icon :icon="item.raw.icon"/>
				</template>
			</v-list-item>
		</template>
	</v-select>
	<v-btn-toggle
		v-if="type=='toggle'"
		v-model="status"
		border
		divided
	>
		<v-btn
			v-for="item in statuses"
			:text="item.title"
			:append-icon="item.icon"
			:active-color="item.color"
			:value="item.value"
		/>
	</v-btn-toggle>
</template>

<style scoped>

</style>