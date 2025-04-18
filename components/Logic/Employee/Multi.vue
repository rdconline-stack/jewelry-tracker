<script
	setup
	lang="ts"
>
const staffs = await useStaff().list()
const positionFiltered = [...new Set(staffs.value.map((staff: any) => staff.positionId))]
</script>

<template>
	<slot
		:staffs="staffs"
		:positions="positionFiltered"
	></slot>
</template>

<style scoped>

</style>