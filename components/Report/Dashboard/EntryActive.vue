<script
	setup
	lang="ts"
>

import {Bar} from "vue-chartjs";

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
	<LogicChartEntry
		#="{options, data, refresh, loading}"
		:is-closed="false"
		:filter="toRaw(filter)"
		:title="$t('title.activeEntry')"
	>
		<ReportChartRefresh
			:width="900"
			:height="400"
			@on-refresh="refresh"
			:loading="loading"
		>
			<template
				#default
				v-if="options && data"
			>
				<Bar
					:options="options"
					:data="data"
				/>
			</template >
		</ReportChartRefresh >
	</LogicChartEntry >
</template >

<style scoped>

</style >