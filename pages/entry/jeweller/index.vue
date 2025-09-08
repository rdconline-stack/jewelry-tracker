<script
	setup
	lang="ts"
>

const filter = ref({
	status: 'in_progress',
})

const itemsPerPage = ref(15);
const currentPage = ref(1);

const items = ref<any[]>([])
const pagination = ref<any>();


const loading = ref(false)
const fetchData = async () => {
	loading.value = true
	try {
		const {} = await useEntry().detailList({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value
		})
	} catch (e) {
		console.error(e)
	} finally {
		loading.value = false
	}
}

</script>

<template>
	<v-data-table-virtual
		:items
		:loading
	></v-data-table-virtual>
</template>

<style scoped>

</style>