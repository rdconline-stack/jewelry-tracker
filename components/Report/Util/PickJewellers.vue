<script
	setup
	lang="ts"
>
const filterData = ref<any[]>([])

const filter = ref({
	groupId: null,
	search: null
})

const jewellerIds = ref<any[]>()
const emit = defineEmits<{
	(e: 'filter', filter: any | null): void
}>();
const updateSelected = (event: any) => {
	filterData.value = event.map((e: any) => e.id);
}

</script>

<template>
	<v-card width="900">
		<v-card-title class="text-body-2 d-flex align-center ga-2">
			<v-icon icon="mdi-account-sync-outline"/>
			<strong>{{ $t('pick') }} {{ $t('jeweller') }}</strong>
		</v-card-title>
		<v-divider/>
		<LogicEmployee #default="{onFilter, staffs, positions, positionMap}">
			<v-row
				class="pa-1 ga-1"
				dense
				no-gutters
			>
				<v-col
					cols="9"
					class="pl-1"
				>
					<v-sheet>
						<v-chip-group
							selected-class="text-primary font-weight-bold"
							column
							filter
							v-model="filter.groupId"
							@update:model-value="onFilter(filter)"
						>
							<v-chip
								v-for="position in positions"
								:key="position.id"
								:value="position.id"
							>
								{{ position.title }}
							</v-chip>
						</v-chip-group>
					</v-sheet>
				</v-col>
				<v-col>
					<v-text-field
						variant="outlined"
						:label="$t('search')"
						hide-details
						v-model="filter.search"
						@update:model-value="onFilter(filter)"
					/>
				</v-col>
			</v-row>
			<v-divider/>
			<v-data-iterator
				:items="staffs"
				:items-per-page="staffs.length"
				v-model="jewellerIds"
				return-object
				show-select
				@update:model-value="updateSelected"
			>
				<template #default="{items, toggleSelect, isSelected}">
					<v-sheet
						height="600"
						class="pa-0 overflow-y-auto"
					>
						<v-row
							dense
							no-gutters
							class=" pa-1"
						>
							<v-col
								v-for="staff in items"
								cols="4"
								class="pr-1 pb-1"
							>
								<v-card
									elevation="0"
									border
									@click="toggleSelect(staff)"
									:variant="isSelected(staff) ? 'tonal' : 'text'"
									:color="isSelected(staff) ? 'indigo' : ''"
								
								>
									<div class="d-flex flex-no-wrap justify-space-between">
										<div>
											<v-card-title
												:class="isSelected(staff) ? 'font-weight-bold' : ''"
												class="text-body-1 text-wrap"
											>
												{{ staff.raw.fullName }}
											</v-card-title>
											
											<v-card-subtitle>{{
													staff.raw.positionId ? positionMap[staff.raw.positionId].title : ''
												}}
											</v-card-subtitle>
										
										</div>
										
										<v-avatar
											rounded="0"
											size="125"
										>
											<UtilImage
												:border="false"
												:width="80"
												:height="100"
												:src="staff.raw.avatarUrl"
											/>
										</v-avatar>
									</div>
								</v-card>
							</v-col>
						</v-row>
					</v-sheet>
				
				</template>
				<template #no-data>
					<v-sheet height="600">
						<UtilEmpty :text="$t('notFound')"/>
					</v-sheet>
				</template>
			</v-data-iterator>
		
		</LogicEmployee>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('filter', null)"/>
			<v-spacer/>
			<div class="d-flex flex-row align-center">
				<v-icon icon="mdi-account"/>
				x {{ filterData.length }}
			</div>
			<UtilBtnSubmit
				@submit="emit('filter',filterData)"
				text="filter"
				append-icon="mdi-magnify"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>