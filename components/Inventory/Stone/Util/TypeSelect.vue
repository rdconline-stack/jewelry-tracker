<script
	setup
	lang="ts"
>
const modelValue = defineModel({
	default: null
});
const stoneTypes = useState<any[]>('stoneTypes', () => {
	return []
});
</script>

<template>
	<v-select
		:label="$t('type') + $t('stone')"
		min-width="150"
		:items="stoneTypes"
		item-value="id"
		item-title="name"
		chips
		hide-details
		clearable
		v-model="modelValue"
	/>
</template>

<style scoped>

</style>