<script
	setup
	lang="ts"
>
const statuses = useEntry().entryStatuses();
const status = defineModel<string>('status');
const emit = defineEmits<{
	(e: 'update:model-value'): void
}>()
</script>

<template>
	<v-select
		:label="$t('status')"
		:items="statuses"
		variant="outlined"
		density="comfortable"
		v-model="status"
		hide-details
		hide-selected
		clearable
		@update:model-value="emit('update:model-value')"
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