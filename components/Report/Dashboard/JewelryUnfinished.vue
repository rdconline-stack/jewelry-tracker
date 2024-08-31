<script
	setup
	lang="ts"
>

import {Bar, Radar} from "vue-chartjs";
</script >

<template >
	<LogicChartUnfinished
		#="{radar, deadlinebar, refresh, activeCounts, filter, updateFilter, customerGroups, materials, categories, loading}"
		@point-click="(e) => {
								console.log(e)
							}"
	>
		<ReportChartRefresh
			:height="450"
			width="100%"
			:loading="loading"
			header-class="border-b-lg border-primary"
			@on-refresh="refresh"
		>
			<template #header-left>
				<v-btn-toggle
					:model-value="filter.activeCheck"
					color="primary"
					variant="tonal"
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
					variant="tonal"
					density="compact"
					mandatory
					@update:model-value="updateFilter({customerGroup: $event})"
				>
					<v-btn
						:value="null"
					>{{ $t('all') }}
					</v-btn >
					<v-btn
						:value="g.group"
						v-for="g in customerGroups"
					>{{ g.title }}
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
				<v-sheet class="d-flex border-lg rounded-lg border-primary pa-1">
					<v-btn-toggle
						:model-value="filter.materialCode"
						color="primary"
						density="compact"
						variant="tonal"
						mandatory
						@update:model-value="updateFilter({materialCode: $event})"
					>
						<v-btn
							:value="null"
						>{{ $t('all') }}
						</v-btn >
						<v-btn
							:value="mt.materialCode"
							v-for="mt in materials"
						>{{ mt.title }}
						</v-btn >
					</v-btn-toggle >
					<v-spacer ></v-spacer >
					<v-btn-toggle
						:model-value="filter.categoryId"
						color="primary"
						density="compact"
						variant="tonal"
						mandatory
						@update:model-value="updateFilter({categoryId: $event})"
					>
						<v-btn
							:value="null"
						>{{ $t('all') }}
						</v-btn >
						<v-btn
							:value="c.categoryId"
							v-for="c in categories"
							:key="`c${c.categoryId}`"
						>
							<LogicJewelryCategory
								:id="c.categoryId"
								#="{description}"
							>
								{{ description }} ({{ c.count }})
							</LogicJewelryCategory >
						</v-btn >
					</v-btn-toggle >
				</v-sheet >
			</template >
		</ReportChartRefresh >
	</LogicChartUnfinished >
</template >

<style scoped>

</style >