<script
	setup
	lang="ts"
>
import {Radar, Line, Bar} from 'vue-chartjs'
import {Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
const entryStatus = ref(false);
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
	<div >
		
		<v-card >
			<v-card-title >{{ $t('currentActivity') }}</v-card-title >
			<div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
				<LogicChartEntry
					#="{options, data, refresh, loading}"
					:is-closed="entryStatus"
					:filter="toRaw(filter)"
				>
					<ReportChartRefresh
						:width="900"
						:height="400"
						@on-refresh="refresh"
						:loading="loading"
					>
						<template #header-left>
							<v-btn-toggle
								v-model="entryStatus"
								class="position-absolute top-0"
								mandatory
							>
								<v-btn :value="true">{{ $t('entry.closed') }}</v-btn >
								<v-btn :value="false">{{ $t('entry.notYetClosed') }}</v-btn >
								<v-btn :value="null">{{ $t('all') }}</v-btn >
							</v-btn-toggle >
						</template >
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
			
			
			</div >
		</v-card >
		<LogicChartUnfinished
			#="{radar, deadlinebar, refresh, activeCounts, filter, updateFilter, customerGroups, loading}"
			@point-click="(e) => {
								console.log(e)
							}"
		>
			<ReportChartRefresh
				:height="500"
				width="100%"
				:loading="loading"
				@on-refresh="refresh"
			>
				<template #header-left>
					<v-btn-toggle
						:model-value="filter.activeCheck"
						color="primary"
						density="compact"
						mandatory
						@update:model-value="updateFilter({activeCheck: $event})"
					>
						<v-btn
							:value="act.days"
							v-for="act in activeCounts"
						>{{ act.title }} ({{ act.count }})
						</v-btn >
					</v-btn-toggle >
				</template >
				<template #header-right>
					<v-btn-toggle
						:model-value="filter.customerGroup"
						color="primary"
						density="compact"
						mandatory
						@update:model-value="updateFilter({customerGroup: $event})"
					>
						<v-btn
							:value="null"
						>{{ $t('all') }}
						</v-btn >
						<v-btn
							:value="g"
							v-for="g in customerGroups"
						>{{ g }}
						</v-btn >
					</v-btn-toggle >
				</template >
				<template #default>
					<v-row
						class="flex-nowrap px-5"
						no-gutters
					>
						
						<v-col
							class="flex-grow-0 flex-shrink-1"
							cols="3"
							style="min-width: 100px;"
						>
							<v-sheet
								:height="400"
							>
								<template v-if="radar.options && radar.data">
									<Radar
										:options="radar.options"
										:data="radar.data"
									/>
								</template >
							</v-sheet >
						</v-col >
						<v-col
							class="flex-grow-1 flex-shrink-0"
							cols="1"
							style="min-width: 100px; max-width: 100%;"
						>
							<v-sheet
								:height="400"
							>
								<template v-if="deadlinebar.options && deadlinebar.data">
									<Bar
										:options="deadlinebar.options"
										:data="deadlinebar.data"
									/>
								</template >
							</v-sheet >
						</v-col >
					
					</v-row >
				</template >
			</ReportChartRefresh >
		</LogicChartUnfinished >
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