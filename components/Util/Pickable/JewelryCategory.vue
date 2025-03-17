<script
	setup
	lang="ts"
>

const categories = useState<any[]>('jewelryCategories');
const modelValue = defineModel('value', {
	required: true,
	default: null
})

</script>

<template>
	<v-select
		class="font-weight-bold text-caption"
		label="ប្រភេទគ្រឿង"
		item-value="id"
		hide-details
		v-model="modelValue"
		:items="categories"
	></v-select>
</template>

<style scoped>

</style>