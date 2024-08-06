<script setup lang="ts">
defineProps<{filter: any}>()
</script>

<template>
	<div>
		<div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
			<ReportDashboardByEntryDetail />
            <ReportDashboardActiveEntryPolar/>
			<ReportDashboardByStaffEntryDetailActive />
			<ReportDashboardByStaff />
            <ReportDashboardJewelryRadar />
		</div>
	</div>
</template>

<style scoped>

</style>