<script
	setup
	lang="ts"
>

import {Bar, Radar} from "vue-chartjs";
</script>

<template>
	<LogicChartUnfinished
		#="{radar, deadlinebar, refresh, activeCounts, filter, updateFilter, customerGroups, materials, categories, customers, loading, showLabel, polarArea}"
	>
		<ReportChartRefresh
			:height="450"
			width="100%"
			:loading="loading"
			@on-refresh="refresh"
		>
			<template #header-left>
				<v-btn-toggle
					:model-value="filter.activeCheck"
					color="primary"
					density="compact"
					divided
					border
					mandatory
					@update:model-value="updateFilter({activeCheck: $event})"
				>
					<v-btn
						v-for="(act, index) in activeCounts"
						:base-color="act.color"
						:value="act.days"
						:variant="index > 1 ? 'tonal' : 'flat'"
						class="font-weight-bold"
					>
						<template #default>
							<span class="text-body-2">{{ act.title }} <b>(x{{ act.count }})</b></span>
						</template>
					</v-btn>
				</v-btn-toggle>
			</template>
			<template #header-right>
				<v-sheet
					width="200"
					class="py-1"
				>
					<v-select
						:items="customerGroups"
						item-value="group"
						item-title="title"
						density="compact"
						variant="outlined"
						hide-details
						:label="$t('customerGroup')"
						:model-value="filter.customerGroup"
						@update:model-value="updateFilter({customerGroup: $event, customerId: null})"
						clearable
					>
						<template #item="{item, props}">
							<v-list-item
								v-bind="props"
								:value="item.value"
								:title="item.title"
							></v-list-item>
						</template>
						<template #selection="{item}">
							{{ item.title }}
						</template>
					</v-select>
				</v-sheet>
				<v-sheet
					width="250"
					class="px-2"
				>
					<v-select
						:items="customers"
						item-value="customerId"
						item-title="count"
						density="compact"
						variant="outlined"
						hide-details
						:label="$t('customer')"
						:disabled="!filter.customerGroup"
						:model-value="filter.customerId"
						@update:model-value="updateFilter({customerId: $event})"
						clearable
					>
						<template #item="{item, props}">
							<v-list-item
								v-bind="props"
								:value="item.value"
							>
								<template #title>
									<LogicCustomer
										#="{customerName}"
										:id="item.value"
									>
										{{ customerName }}
									</LogicCustomer>
								</template>
								<template #append>
									{{ item.title }}
								</template>
							</v-list-item>
						</template>
						<template #selection="{item}">
							<LogicCustomer
								#="{customerName}"
								:id="item.value"
							>
								{{ customerName }}
							</LogicCustomer>
						</template>
					</v-select>
				</v-sheet>
			</template>
			<template #default>
				<v-divider/>
				
				<v-row
					class="flex-nowrap"
					no-gutters
				>
					
					<v-col
						cols="3"
					>
						<v-sheet
							:height="450"
							class=" pb-2 border-e"
						>
							<!--							<template v-if="polarArea.options && polarArea.data">-->
							<!--								<PolarArea-->
							<!--									:options="polarArea.options"-->
							<!--									:data="polarArea.data"-->
							<!--								/>-->
							<!--							</template>-->
							<template v-if="radar.options && radar.data">
								<Radar
									:options="radar.options"
									:data="radar.data"
								/>
							</template>
						</v-sheet>
					</v-col>
					<v-col
						cols="9"
					>
						<v-sheet
							:height="450"
							class="pb-4 px-2"
						>
							<template v-if="deadlinebar.options && deadlinebar.data">
								<Bar
									:options="deadlinebar.options"
									:data="deadlinebar.data"
								/>
							</template>
						</v-sheet>
					</v-col>
				
				</v-row>
			</template>
		</ReportChartRefresh>
	</LogicChartUnfinished>
</template>

<style scoped>

</style>