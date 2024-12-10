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
// onMounted(async () => {
// 	await useJewelry().categories();
// })
</script>

<template>
	<div class="pa-1">
		<v-row
			dense
			no-gutters
		>
			
			<v-col
				cols="12"
				class="pb-1"
			>
				<ReportDashboardElementMaterialStock/>
			</v-col>
			<v-col
				cols="12"
			
			>
				<ReportDashboardElementHealth/>
			</v-col>
			<v-col
				cols="12"
				class="pt-1"
			>
				<ReportDashboardElementCast/>
			</v-col>
			<v-col
				cols="12"
				class="pt-1"
			>
				<dev-only>
					<ReportDashboardElementEntityProgress/>
				</dev-only>
			</v-col>
			<v-col
				cols="12"
				class="pt-1"
			>
				<ReportDashboardJewelryUnfinished/>
			</v-col>
			<v-col
				cols="12"
				class="pt-1"
			>
				<ReportDashboardElementEntryStatus/>
			</v-col>
			<v-col
				cols="12"
				class="pt-1"
			>
				<ReportDashboardElementJewellerJW/>
			</v-col>
		
		</v-row>
	
	</div>
</template>

<style scoped>

</style>