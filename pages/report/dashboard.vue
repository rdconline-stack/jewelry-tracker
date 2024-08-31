<script
	setup
	lang="ts"
>
import {Radar, Line, Bar} from 'vue-chartjs'

const filter = ref<any>();
const route = useRoute()
watch(
	() => route.query,
	query => {
		filter.value = query;
	}
)
</script >

<template >
	<div class="pa-1">
		<ReportDashboardJewelryUnfinished />
		<ReportDashboardEntryActive />
		
		<LogicChartJeweller
			:datasets="['totalCount','totalCountUnfinished', 'totalWeightUnfinished']"
			:filter="{...toRaw(filter), isClosed: false}"
			#="{data, options, refresh, loading}"
			:title="$t('title.jewellerQuantity')"
		>
			<ReportChartRefresh
				:width="1800"
				:height="500"
				class="my-5"
				:loading="loading"
				@on-refresh="refresh"
			>
				<template #default>
					<Line
						:data="data"
						:options="options"
					/>
				</template >
			</ReportChartRefresh >
		</LogicChartJeweller >
		<LogicChartJeweller #="{data, options, refresh, loading}">
			<ReportChartRefresh
				:width="1800"
				:filter="toRaw(filter)"
				:loading="loading"
				@on-refresh="refresh"
			>
				<template #default>
					<Line
						:data="data"
						:options="options"
					/>
				</template >
			</ReportChartRefresh >
		</LogicChartJeweller >
	</div >
</template >

<style scoped>

</style >