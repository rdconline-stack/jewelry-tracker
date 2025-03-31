<script
	setup
	lang="ts"
>

withDefaults(defineProps<{
	width?: number | string,
	multi?: boolean;
}>(), {
	width: 200,
	multi: false,
})
const emit = defineEmits<{
	(e: 'updated:value'): void
}>()
const categories = useState<any[]>('jewelryCategories');
const modelValue = defineModel('value', {
	required: true,
	default: null
})

</script>

<template>
	<v-select
		:min-width="width"
		chips
		class="font-weight-bold text-caption"
		label="ប្រភេទគ្រឿង"
		item-value="id"
		hide-details
		item-title="description"
		:multiple="multi"
		v-model="modelValue"
		:items="categories"
		clearable
		max-width="400"
		@update:model-value="emit('updated:value')"
	>
		<template #selection="{item}">
			<v-list-item>{{ item }}</v-list-item>
		</template>
		<template #item="{item ,props}">
			<v-list-item
				color="primary"
				v-bind="props"
			>
				<template #title>
					<b>{{ item.raw.code }}</b>-<span>{{ item.raw.description }}</span>
				</template>
			</v-list-item>
		</template>
	</v-select>
</template>

<style scoped>

</style>