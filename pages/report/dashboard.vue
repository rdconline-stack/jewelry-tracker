<script
	setup
	lang="ts"
>

import {ReportDashboardElementHealth} from "#components";

const filter = ref<any>();
const route = useRoute();


watch(
	() => route.query,
	query => {
		filter.value = query;
	}
)
</script>

<template>
	<div class="pa-1">
		<v-row
			dense
			no-gutters
			class="ga-1"
		>
			<v-col cols="12">
				<ReportDashboardJewelryUnfinished/>
			</v-col>
			<v-col cols="12">
				<ReportDashboardElementHealth/>
			</v-col>
		</v-row>
		<!--		<ReportDashboardJewelryUnfinished/>-->
	</div>
</template>

<style scoped>

</style>