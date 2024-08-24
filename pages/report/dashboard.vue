<script
	setup
	lang="ts"
>
import {Radar, Line, Bar} from 'vue-chartjs'
import {Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
defineProps<{ filter: any }>()
const entryStatus = ref();
</script >

<template >
	<div >
		
		<v-card >
			<v-card-title >{{ $t('currentActivity') }}</v-card-title >
			<div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
				<v-sheet
					height="400"
					min-width="750"
					width="900"
					border
				>
					<LogicChartEntry
						#="{options, data, refresh}"
						:is-closed="entryStatus"
					>
						<template v-if="options && data">
							<Bar
								:options="options"
								:data="data"
							/>
						</template >
					</LogicChartEntry >
					<v-btn-toggle
						v-model="entryStatus"
						class="position-absolute top-0"
						mandatory
					>
						<v-btn :value="true">closed</v-btn >
						<v-btn :value="false">not yet closed</v-btn >
						<v-btn :value="undefined">all</v-btn >
					</v-btn-toggle >
				</v-sheet >
			
			</div >
		</v-card >
		<v-card
			class="px-5"
			elevation="2"
			width="1900"
		>
			<LogicChartUnfinished
				#="{radar, deadlinebar, refresh, activeCounts, filter, updateFilter, customerGroups}"
				@point-click="(e) => {
								console.log(e)
							}"
			>
				<v-card-title class="d-flex">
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
					<v-spacer ></v-spacer >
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
					<v-btn
						style="position: absolute; right: 0; top: 0;"
						icon="mdi-refresh"
						variant="text"
						@click="refresh()"
					></v-btn >
				</v-card-title >
				<v-sheet
					class="d-flex justify-space-between"
				>
					<v-sheet
						height="400"
						min-width="400"
						border
					>
						<template v-if="radar.options && radar.data">
							<Radar
								:options="radar.options"
								:data="radar.data"
							/>
						</template >
					</v-sheet >
					<v-sheet
						height="400"
						:width="1400"
						border
					>
						<template v-if="deadlinebar.options && deadlinebar.data">
							<Bar
								:options="deadlinebar.options"
								:data="deadlinebar.data"
							/>
						</template >
					</v-sheet >
				</v-sheet >
			</LogicChartUnfinished >
		</v-card >
		<v-card >
			<v-card-title >{{ $t('completedActivity') }}</v-card-title >
			<div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
				<ReportDashboardByEntryDetail />
				<ReportDashboardByStaffEntryDetailActive />
			</div >
			<v-sheet
				width="1800"
				height="500"
			>
				<LogicChartJeweller
					:datasets="['totalCountUnfinished']"
					:filter="{isClosed: false}"
					#="{data, options, refresh}"
				>
					<Bar
						:data="data"
						:options="options"
					/>
				</LogicChartJeweller >
			</v-sheet >
			<v-sheet
				width="1800"
				height="500"
			>
				<LogicChartJeweller #="{data, options, refresh}">
					<Line
						:data="data"
						:options="options"
					/>
				</LogicChartJeweller >
			</v-sheet >
		</v-card >
	</div >
</template >

<style scoped>

</style >