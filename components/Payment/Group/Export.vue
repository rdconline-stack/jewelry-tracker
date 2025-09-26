<script
	setup
	lang="ts"
>
import * as XLSX from "xlsx";

const props = defineProps<{
	items: any
}>()
const title = ref();
const icon = ref()
const exportAsExcel = () => {
	const fileName = 'group_payment.xlsx'
	const workSheet = XLSX.utils.json_to_sheet(props.items);
	const workBook = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(workBook, workSheet, 'Sheet1');
	XLSX.writeFile(workBook, fileName)
}
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="primary"
	>
		<div>{{ items.length }}</div>
		<template #submit>
			<v-btn @click="exportAsExcel">excel</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>