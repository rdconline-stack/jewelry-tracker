<script
	setup
	lang="ts"
>

import {Bar, Radar} from "vue-chartjs";
</script >

<template >
	<LogicChartUnfinished
		#="{radar, deadlinebar, refresh, activeCounts, filter, updateFilter, customerGroups, materials, categories, customers, loading}"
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
				<v-sheet width="200">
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
							></v-list-item >
						</template >
						<template #selection="{item}">
							{{ item.title }}
						</template >
					</v-select >
				</v-sheet >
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
									</LogicCustomer >
								</template >
								<template #append>
									{{ item.title }}
								</template >
							</v-list-item >
						</template >
						<template #selection="{item}">
							<LogicCustomer
								#="{customerName}"
								:id="item.value"
							>
								{{ customerName }}
							</LogicCustomer >
						</template >
					</v-select >
				</v-sheet >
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
					<v-sheet width="250">
						<v-select
							density="compact"
							color="primary"
							variant="outlined"
							hide-details
							:label="$t('category')"
							:items="categories"
							item-value="categoryId"
							item-title="count"
							:model-value="filter.categoryId"
							@update:model-value="updateFilter({categoryId: $event})"
							clearable
						>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
									:value="item.value"
								>
									<template #title>
										<LogicJewelryCategory
											#="{title}"
											:id="item.value"
										>
											{{ title }}
										</LogicJewelryCategory >
									</template >
									<template #append>
										{{ item.title }}
									</template >
								</v-list-item >
							</template >
							<template #selection="{item}">
								<LogicJewelryCategory
									#="{title}"
									:id="item.value"
								>
									{{ title }}
								</LogicJewelryCategory >
							</template >
						</v-select >
					</v-sheet >
				</v-sheet >
			</template >
		</ReportChartRefresh >
	</LogicChartUnfinished >
</template >

<style scoped>

</style >