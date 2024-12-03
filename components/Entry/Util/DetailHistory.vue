<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	jewelryId: number;
	height?: number;
	showEntry?: boolean
}>(), {
	showEntry: true,
	height: 600
});
const id = computed(() => prop.jewelryId);

const {
	data: detail,
	status,
	refresh
} = await useLazyAsyncData('progressJW', () => useJewelry().historyById(prop.jewelryId), {
	watch: [id]
});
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
			v-if="status==='pending'"
			class="text-center pt-5"
		>
			Loading
		</div>
		<div v-if="status==='success'">
			<slot :progress="detail?.timelines"/>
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
					rounded
					min-height="100"
					icon="mdi-printer"
					size="small"
					v-if="detail?.cast"
				>
					<template #opposite>
						<div class="d-flex flex-column align-start ml-5 text-caption">
							<v-chip
								variant="flat"
								color="purple"
								class="font-weight-bold"
								size="small"
							>{{ detail?.cast.remark }}
							</v-chip>
							#{{ detail?.cast.entryNumber }}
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
								:date="detail?.cast.updatedAt"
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
								>{{ detail?.cast.weightResult }}
								</v-chip>
							</div>
						</v-sheet>
					</div>
				</v-timeline-item>
				<!--</editor-fold>-->
				<LogicEntryCategory
					v-for="record in (detail?.entries || [])"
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
								<div>
									<v-chip
										color="primary"
										size="x-small"
										class="font-weight-bold text-indigo "
										v-if="record.weightComplement"
									>{{ $t('complement') }} {{ record.weightComplement }}
									</v-chip>
									<v-chip
										color="primary"
										size="x-small"
										class="font-weight-bold text-indigo "
										v-if="record.weightSpare"
									>{{ $t('spare') }} {{ record.weightSpare }}
									</v-chip>
								</div>
								<div>
									<v-sheet
										rounded
										border="dashed thin"
										min-width="120"
										max-width="300"
										v-if="record.jewellers?.length > 0"
										class="pa-1 d-flex flex-row ga-1"
									>
										<template
											v-for="jewelerId in record.jewellers"
											:key="jewelerId"
										>
											<LogicStaff
												:id="jewelerId"
												#default="{avatarUrl, fullName}"
											>
												<v-avatar
													
													class="border"
													v-tooltip="fullName"
													:image="avatarUrl"
												>
													<UtilImage
														v-if="avatarUrl"
														:src="avatarUrl"
													/>
													<v-icon
														icon="mdi-account"
														v-if="!avatarUrl"
													/>
												</v-avatar>
											</LogicStaff>
										</template>
									
									</v-sheet>
								</div>
							</v-sheet>
						</div>
					</v-timeline-item>
					<!--			</editor-fold>-->
					
					<!--			<editor-fold desc="Return">-->
					
					<v-timeline-item>
						<template #icon>
							<v-icon
								size="25"
								:color="record.status === 'finished' ? 'success' : 'grey'"
								:icon="record.status === 'finished' ? 'mdi-arrow-left-circle-outline' : 'mdi-clock-time-one-outline'"
							/>
						</template>
						<div
							class="d-flex"
							v-if="record.status === 'finished'"
						>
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
								<div class="text-caption">
									<v-chip
										size="x-small"
										class="font-weight-bold text-indigo "
									>
										{{ $t('debris') }}
										{{ record.weightRemainingMaterialAudit }}
									</v-chip>
									<v-chip
										size="x-small"
										color="primary"
										class="font-weight-bold text-indigo "
									>
										{{ $t('loss') }}៖
										{{ record.weightLoss }}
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
		<div v-if="status=== 'error'">
			Fetch error!
		</div>
	</v-sheet>
</template>

<style scoped>

</style>