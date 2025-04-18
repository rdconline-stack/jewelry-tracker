<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	sorts: string[],
	width?: string | number,
}>(), {
	width: 300
});
const sortBy = defineModel<string>('sortBy', {
	default: null,
});
const dir = defineModel<'asc' | 'desc'>('dir', {
	default: 'asc',
})
</script>

<template>
	<v-select
		:width
		:items="sorts"
		hide-details
		:label="$t('sortBy')"
		v-model="sortBy"
		clearable
	>
		<template #item="{ item , props}">
			<v-list-item
				v-bind="props"
			>
				<template #title>
					{{ $t(item.title) }}
				</template>
			</v-list-item>
		</template>
		<template #selection="{ item}">
			<span>{{ $t(item.title) }}</span>
		</template>
		<template #append>
			<v-btn
				v-if="dir == 'asc'"
				variant="text"
				icon="mdi-arrow-down"
				@click="dir = 'desc'"
			/>
			<v-btn
				v-if="dir == 'desc'"
				variant="text"
				color="warning"
				icon="mdi-arrow-up"
				@click="dir = 'asc'"
			/>
		</template>
	</v-select>
</template>

<style scoped>

</style>