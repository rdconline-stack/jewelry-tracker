<script
	setup
	lang="ts"
>
const statuses = useEntry().detailStatuses();
const status = defineModel<string>('status');
</script>

<template>
	<v-select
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
</template>

<style scoped>

</style>