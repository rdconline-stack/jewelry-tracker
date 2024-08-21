<script
	setup
	lang="ts"
>
import {Bar} from 'vue-chartjs'
import {Radar} from 'vue-chartjs'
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
					class="position-relative"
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
				<v-sheet
					height="400"
					min-width="400"
					border
				>
					<LogicChartUnfinished #="{radar, refresh}">
						<template v-if="radar.options && radar.data">
							<Radar
								:options="radar.options"
								:data="radar.data"
							/>
						</template >
					</LogicChartUnfinished >
				</v-sheet >
				<v-sheet
					height="400"
					width="100%"
					border
					class="position-relative"
				>
					<LogicChartUnfinished #="{deadlinebar, refresh, activeCounts, activeCheck, activeToggle}">
						<template v-if="deadlinebar.options && deadlinebar.data">
							<Bar
								:options="deadlinebar.options"
								:data="deadlinebar.data"
							/>
						</template >
						<v-btn-toggle
							:model-value="activeCheck"
							class="position-absolute top-0"
							mandatory
							@update:model-value="activeToggle"
						>
							<v-btn
								:value="act.days"
								v-for="act in activeCounts"
							>{{ act.title }} ({{ act.count }})
							</v-btn >
						</v-btn-toggle >
						<v-btn
							style="position: absolute; right: 0; top: 0;"
							icon="mdi-refresh"
							variant="text"
							@click="refresh()"
						></v-btn >
					</LogicChartUnfinished >
				</v-sheet >
			</div >
		</v-card >
		<v-card >
			<v-card-title >{{ $t('completedActivity') }}</v-card-title >
			<div class="d-flex flex-wrap align-content-start align-baseline align-start ga-1 pa-1">
				<ReportDashboardByEntryDetail />
				<ReportDashboardByStaffEntryDetailActive />
				<ReportDashboardByStaff />
			</div >
		</v-card >
	</div >
</template >

<style scoped>

</style >