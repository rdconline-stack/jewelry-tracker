<script
	setup
	lang="ts"
>

const stoneTypeId = defineModel<number>('id');
const stoneTypes = useState<any[]>('stoneTypes')
</script>

<template>
	
	<v-select
		:label="$t('stoneType')"
		prepend-inner-icon="mdi-diamond"
		:items="stoneTypes"
		item-title="name"
		item-value="id"
		variant="outlined"
		hide-details
		v-model="stoneTypeId"
	></v-select>
</template>

<style scoped>

</style>