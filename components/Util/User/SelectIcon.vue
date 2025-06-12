<script
	setup
	lang="ts"
>

export type Icon = {
	name: string,
	value: string,
}
defineProps<{
	strategy: 'all' | 'page' | 'single'
}>()

const search = ref();
const select = ref<Icon[]>([])

const emit = defineEmits<{
	(e: 'select', items: Icon[]): void
}>()
const icons = computed(() => {
	const icon: Icon[] = [];
	for (const [key, value] of Object.entries(iconsAlias)) {
		icon.push({name: key, value});
	}
	if (search.value) {
		return icon.filter((item) =>
			item.name.toLowerCase().includes(search.value.toLowerCase())
			|| item.value.toLowerCase().includes(search.value.toLowerCase())
		)
	}
	return icon
});

</script>

<template>
	<UtilDialogCard
		icon="circle-multiple"
		title="Select Icon"
	>
		<div class="pa-2">
			<v-text-field
				width="280"
				hide-details
				label="Search"
				append-inner-icon="$search"
				v-model="search"
			/>
			<v-sheet
				width="300"
				height="400"
				class="d-flex flex-wrap align-content-start overflow-auto"
			>
				<v-data-iterator
					:items-per-page="icons.length"
					:items="icons"
					:select-strategy="strategy"
					return-object
					v-model="select"
				>
					<template #default="{items, toggleSelect, isSelected}">
						<v-icon
							v-for="icon in items"
							class="ma-2"
							:color="isSelected(icon)? 'orange': ''"
							size="40"
							:icon="icon.raw.value"
							@click="toggleSelect(icon)"
						/>
					</template>
				</v-data-iterator>
			</v-sheet>
		</div>
		<template #submit>
			<v-btn
				:disabled="select.length == 0"
				variant="flat"
				@click="emit('select', select)"
			>Select
			</v-btn>
		</template>
	
	</UtilDialogCard>
</template>

<style scoped>

</style>