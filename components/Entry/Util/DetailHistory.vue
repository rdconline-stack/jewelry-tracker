<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	jewelryId: number;
	height: number;
	showEntry?: boolean
}>(), {
	showEntry: true
});
const resource = ref<any>()
const records = ref<any[]>([]);
const loading = ref(false);
const timelines = ref<any[]>()
const fetchData = async () => {
	loading.value = true
	const data = await useJewelry().historyById(prop.jewelryId);
	if (data) {
		resource.value = data.cast
		records.value = data.entries;
		timelines.value = data.timeline
	}
	loading.value = false
}
onMounted(() => {
	fetchData();
})
</script>

<template>
	<v-sheet
		min-width="480"
		border
		rounded
		:height
		class="border-dashed pr-5 overflow-y-auto"
	>
		<div
			v-if="loading"
			class="text-center pt-5"
		>Loading
		</div>
		<div v-else>
			<slot :progress="timelines"/>
			<v-timeline
				class="text-body-2"
				v-if="showEntry"
				dot-color="white"
				density="comfortable"
				
				align="start"
				side="end"
				fill-dot
			>
				<!--<editor-fold desc="Resource">-->
				<v-timeline-item
					v-if="resource"
					rounded
					min-height="100"
					icon="mdi-printer"
					size="small"
				>
					<template #opposite>
						<div class="d-flex flex-column align-start ml-5 text-caption">
							<v-chip
								variant="flat"
								color="purple"
								class="font-weight-bold"
								size="small"
							>{{ resource.remark }}
							</v-chip>
							#{{ resource.entryNumber }}
						</div>
					</template>
					<template #icon>
						<v-icon
							size="35"
							color="purple"
							icon="mdi-fire"
						/>
					</template>
					<div class="d-flex">
						<v-sheet
							width="100"
							class="me-4"
						>
							<UtilDateView
								:date="resource.updatedAt"
								format="DD/MM/YYYY hh:mm A"
							/>
						</v-sheet>
						<v-sheet
							min-width="100"
							class="d-flex flex-column ga-1"
						>
							<strong>{{ $t('cast') }}</strong>
							<div>{{ $t('weight') + $t('cut') }}៖
								<v-chip
									size="small"
									class="font-weight-bold text-purple "
								>{{ resource.weightResult }}
								</v-chip>
							</div>
						</v-sheet>
					</div>
				</v-timeline-item>
				<!--</editor-fold>-->
				
				<LogicEntryCategory
					v-for="record in records"
					:id="record.categoryId"
					#="{color, icon, title}"
				>
					<!--<editor-fold desc="Give">-->
					<v-timeline-item
						size="small"
					>
						<template #opposite>
							<div class="d-flex flex-column align-start ml-5 text-caption">
								#{{ record.entryNumber }}
							</div>
						</template>
						<template #icon>
							<v-icon
								size="25"
								color="warning"
								icon="mdi-arrow-right-circle-outline"
							/>
						</template>
						<div class="d-flex">
							<v-sheet
								width="100"
								class="me-4"
							>
								<UtilDateView
									:show-time-ago="false"
									:date="record.createdAt"
									format="DD/MM/YYYY hh:mm A"
								/>
							</v-sheet>
							<v-sheet
								width="140"
								class="d-flex flex-column ga-1"
							>
								<div
									:class="`text-${color}`"
									class="d-flex flex-row ga-2"
								><strong>{{ $t(title) }}</strong>
									<v-icon
										size="20"
										:icon
									/>
								</div>
								<div class="d-flex flex-row justify-space-between">{{ $t('weight') + $t('give') }}៖
									<v-chip
										color="warning"
										size="small"
										class="font-weight-bold text-indigo "
									>{{ record.weightJeweller }}
									</v-chip>
								</div>
							</v-sheet>
						</div>
					</v-timeline-item>
					<!--			</editor-fold>-->
					
					<!--			<editor-fold desc="Return">-->
					
					<v-timeline-item v-if="record.status === 'finished'">
						<template #icon>
							<v-icon
								size="25"
								color="success"
								icon="mdi-arrow-left-circle-outline"
							/>
						</template>
						<div class="d-flex">
							<v-sheet
								width="100"
								class="me-4"
							>
								<UtilDateView
									:show-time-ago="false"
									:date="record.updatedAt"
									format="DD/MM/YYYY hh:mm A"
								/>
							</v-sheet>
							<v-sheet
								min-width="140"
								class="d-flex flex-column ga-1"
							>
								<div class="d-flex flex-row justify-space-between">{{ $t('weight') + $t('return') }}៖
									<v-chip
										color="success"
										size="small"
										class="font-weight-bold text-indigo "
									>{{ record.weightUpdate }}
									</v-chip>
								</div>
							</v-sheet>
						</div>
					</v-timeline-item>
					<v-timeline-item
						dot-color="red"
						v-if="record.status === 'deleted'"
					>
						<template #icon>
							<v-icon
								size="25"
								color="white"
								icon="mdi-delete-variant"
							/>
						</template>
						<div class="d-flex">
							<v-sheet
								width="100"
								class="me-4"
							>
								<UtilDateView
									:show-time-ago="false"
									:date="record.updatedAt"
									format="DD/MM/YYYY hh:mm A"
								/>
							</v-sheet>
							<v-sheet
								min-width="140"
								class="d-flex flex-column ga-1 text-error"
							>
								<strong>{{ $t('deleted') }}</strong>
							</v-sheet>
						</div>
					</v-timeline-item>
					<v-timeline-item
						dot-color="grey"
						v-if="record.status === 'frozen'"
					>
						<template #icon>
							<v-icon
								size="20"
								color="white"
								icon="mdi-pause-box-outline"
							/>
						</template>
						<div class="d-flex">
							<v-sheet
								width="100"
								class="me-4"
							>
								<UtilDateView
									:show-time-ago="false"
									:date="record.updatedAt"
									format="DD/MM/YYYY hh:mm A"
								/>
							</v-sheet>
							<v-sheet
								min-width="140"
								class="d-flex flex-column ga-1 text-grey"
							>
								<strong>{{ $t('freeze') }}</strong>
							</v-sheet>
						</div>
					</v-timeline-item>
					<!--			</editor-fold>-->
				</LogicEntryCategory>
			
			</v-timeline>
		</div>
	</v-sheet>
</template>

<style scoped>

</style>