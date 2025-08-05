<script
	setup
	lang="ts"
>
const data = await useSale().invoiceList({})
</script>

<template>
	<v-data-table-virtual
		:height="500"
		fixed-footer
		fixed-header
		:items="data.records ?? []"
	></v-data-table-virtual>
</template>

<style scoped>

</style>