<script
	setup
	lang="ts"
>
import {statuesWax} from "~/types/utilities-filter";

const prop = withDefaults(defineProps<{
	jewelryId: number;
	height?: number;
	minHeight?: number;
	showEntry?: boolean;
	showFilter?: boolean;
}>(), {
	showEntry: true,
	showFilter: false,
	height: 600
});
const id = computed(() => prop.jewelryId);

const filterState = ref('all');
const showTransaction = defineModel('show', {
	default: false
})
const castStatues = statuesWax;
const castStatusMap = computed(() => {
	let map: any = {};
	castStatues.forEach(l => {
		map[l.value] = l
	})
	return map
})
const loading = ref(false);

const cast = ref<any[]>([]);
const complements = ref([]);
const entries = ref<any[]>([]);
const timeline = ref([])
const fetchData = async () => {
	loading.value = true;
	try {
		const {
			cast: castResponse,
			complements: complementsResponse,
			entries: entriesResponse,
			timeline: timelineResponse,
		} = await useJewelry().historyById(id.value);
		if (castResponse) cast.value = castResponse;
		if (complementsResponse) complements.value = complementsResponse;
		if (timelineResponse) timeline.value = timelineResponse;
		if (entriesResponse) {
			entries.value = entriesResponse;
		} else {
			entries.value = [];
		}
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};
const iconReturn = (entry: any) => {
	let icon: string = '';
	let color: string = ''
	if (entry.status === 'finished' && !entry.isBroken) {
		icon = 'mdi-arrow-u-left-bottom-bold'
		color = 'success'
	} else if (entry.status === 'finished' && entry.isBroken) {
		icon = 'mdi-image-broken-variant'
		color = 'red'
	} else {
		icon = 'mdi-clock-time-one-outline'
		color = 'blue-grey'
	}
	return {
		icon, color
	}
}
watch(() => id.value, () => {
	fetchData()
})
onMounted(() => {
	fetchData();
})

</script>

<template>
	<div class="d-flex flex-column">
		<v-btn-toggle
			border
			divided
			class="my-1"
			variant="flat"
			color="indigo"
			mandatory
			v-model="filterState"
			v-if="showFilter"
		>
			<v-btn value="all">{{ $t('all') }}</v-btn>
			<v-btn
				append-icon="mdi-fire"
				value="cast"
			>{{ $t('cast') }}
			</v-btn>
			<v-btn
				append-icon="mdi-account"
				value="entry"
			>{{ $t('jeweller') }}
			</v-btn>
			<v-btn
				append-icon="mdi-clock"
				value="timeline"
			>{{ $t('step') + $t('all') + $t('jw') }}
			</v-btn>
		</v-btn-toggle>
		<v-divider/>
		<div
			v-if="entries.length > 0"
			class="d-flex flex-row justify-space-between"
		>
			<v-spacer/>
			<div>
				<v-checkbox
					density="comfortable"
					hide-details
					color="accent"
					v-model="showTransaction"
				>
					<template #prepend>
						<span class="text-caption">បំរែបំំរួលទម្ងន់</span>
					</template>
				</v-checkbox>
			</div>
		</div>
		<v-sheet
			min-width="590"
			border
			rounded
			:height="minHeight ? undefined : height"
			:min-height="minHeight"
			:max-height="minHeight ? undefined : 630"
			class="border-dashed overflow-y-auto "
		>
			<div
				v-if="loading"
				class="text-center pt-5"
			>
				Loading
			</div>
			<div v-else>
				<slot :progress="timeline"/>
				<v-timeline
					v-if="showEntry && entries || cast"
					class="text-body-2 mr-4"
					dot-color="white"
					density="comfortable"
					align="start"
					side="end"
					fill-dot
				>
					<!--<editor-fold desc="Cast">-->
					
					<template v-if="filterState=='cast' || filterState == 'all'">
						<v-timeline-item
							rounded
							min-height="100"
							size="small"
							v-for="cst in cast"
						>
							<template #opposite>
								<div class="d-flex flex-column align-start ml-5 text-caption">
									<v-chip
										variant="flat"
										color="indigo"
										class="font-weight-bold"
										size="small"
									>{{ cst?.remark }}
									</v-chip>
									#{{ cst?.entryNumber }}
								</div>
							</template>
							<template #icon>
								<v-icon
									size="25"
									:color="castStatusMap[cst.status]?.color"
									:icon="castStatusMap[cst.status]?.icon"
								/>
							</template>
							<div class="d-flex">
								<v-sheet
									width="130"
									class="me-1"
								>
									<UtilDateView
										:date="cst.updatedAt"
										format="DD/MM/YYYY hh:mm A"
									/>
								</v-sheet>
								<v-sheet
									min-width="100"
									class="d-flex flex-column ga-1"
								>
									<strong> {{ castStatusMap[cst.status].title }}</strong>
									<div v-if="cst.status=='cut'">{{ $t('weight') + $t('cut') }}៖
										<v-chip
											size="small"
											class="font-weight-bold text-purple"
										
										>{{ formatNum(cst?.weightResult) }}
										</v-chip>
									</div>
								</v-sheet>
							</div>
						</v-timeline-item>
					</template>
					<!--</editor-fold>-->
					<template v-if="filterState == 'entry' || filterState == 'all'">
						<LogicEntryCategory
							v-for="record in entries"
							:id="record.categoryId"
							#="{color, icon, title}"
						>
							<!--<editor-fold desc="Give">-->
							<v-hover #default="{props, isHovering}">
								<v-timeline-item
									v-bind="props"
									rounded
									min-height="100"
									class="border"
									:dot-color="isHovering ? 'accent' : 'white'"
								>
									<template #opposite>
										<div :class="['d-flex flex-column align-start ml-5 text-caption', {'font-weight-bold': isHovering}]">
											#{{ record?.entryNumber }}
											<UtilUserCreatedByProfile
												size="small"
												:width="145"
												:item="record.createdByProfile"
											/>
										</div>
									</template>
									<template #icon>
										<v-icon
											size="25"
											:color="isHovering? 'white' : 'accent'"
											icon="mdi-arrow-top-right"
										/>
									</template>
									<template #default>
										<v-sheet
											class="d-flex flex-row pa-2 cursor-grabbing"
										>
											<v-sheet
												width="130"
												class="me-1 d-flex flex-column ga-1"
											>
												<UtilDateView
													:show-time-ago="true"
													:date="record.createdAt"
													format="DD/MM/YY hh:mm A"
												/>
												<UtilPhotos
													v-if="record.photoUrls"
													:src="record.photoUrls"
												/>
											</v-sheet>
											<v-sheet
												width="140"
												class="d-flex flex-column ga-1"
											>
												<div
													:class="['d-flex flex-row align-start ga-2']"
												>
													
													<!--<editor-fold desc="Cast">-->
													
													<!--</editor-fold>-->
													<template v-if="filterState == 'entry' || filterState == 'all'">
														<LogicEntryCategory
															v-for="record in entries"
															:id="record.categoryId"
															#="{color, icon, title}"
														>
															<!--<editor-fold desc="Give">-->
															<v-hover #default="{props, isHovering}">
																<v-timeline-item
																	v-bind="props"
																	rounded
																	min-height="100"
																	class="border"
																	:dot-color="isHovering ? 'accent' : 'white'"
																>
																	<template #opposite>
																		<div :class="['d-flex flex-column align-start ml-5 text-caption', {'font-weight-bold': isHovering}]">
																			#{{ record?.entryNumber }}
																			<UtilUserCreatedByProfile
																				size="small"
																				:width="145"
																				:item="record.createdByProfile"
																			/>
																		</div>
																	</template>
																	<template #icon>
																		<v-icon
																			size="25"
																			:color="isHovering? 'white' : 'accent'"
																			icon="mdi-arrow-top-right"
																		/>
																	</template>
																	<template #default>
																		<v-sheet
																			class="d-flex flex-row pa-2 cursor-grabbing"
																		>
																			<v-sheet
																				width="130"
																				class="me-1 d-flex flex-column ga-1"
																			>
																				<UtilDateView
																					:show-time-ago="true"
																					:date="record.createdAt"
																					format="DD/MM/YY hh:mm A"
																				/>
																				<UtilPhotos
																					v-if="record.photoUrls"
																					:src="record.photoUrls"
																				/>
																			</v-sheet>
																			<v-sheet
																				width="140"
																				class="d-flex flex-column ga-1"
																			>
																				<div
																					:class="['d-flex flex-row align-start ga-2']"
																				>
																					<pre
																						class="text-body-2"
																						:class="{ 'font-weight-bold': isHovering}"
																					>{{ $t(title) }}</pre>
																					<v-avatar
																						:variant="isHovering ? 'elevated':'text'"
																						:color
																						:icon
																					/>
																				</div>
																				<div class="d-flex flex-column ga-1 ">
																					<v-sheet
																						min-width="140"
																						class="d-flex flex-row justify-space-between align-center"
																					>
																									<pre>{{
																											$t('give')
																										}}៖</pre>
																						<div
																							class="font-weight-bold "
																						>{{
																								formatNum(record?.weightJeweller)
																							}}
																						</div>
																					</v-sheet>
																					<v-sheet
																						class="d-flex flex-row align-center justify-space-between text-caption"
																						v-if="record?.weightComplement > 0 || record.weightSpare > 0"
																					>
																						<v-badge
																							color="error"
																							floating
																							location="start top"
																							dot
																						>
																										<pre> {{
																												$t('complement')
																											}}៖</pre>
																						</v-badge>
																						<b
																							class="font-weight-bold text-indigo "
																						> + {{
																								formatNum(record?.weightComplement)
																							}}
																						</b>
																					</v-sheet>
																				</div>
																				<div
																					class="text-caption d-flex flex-row justify-space-between"
																					v-if="record?.weightAddedMaterial > 0 || record?.weightAddedStone > 0"
																				>
																								<pre>{{
																										$t('add')
																									}}៖</pre>
																					<v-chip
																						v-if="record?.weightAddedMaterial > 0"
																						size="x-small"
																						class="font-weight-bold text-indigo "
																					
																					>
																						+{{
																							formatNum(record?.weightAddedMaterial)
																						}}
																					</v-chip>
																					<v-chip
																						v-if="record?.weightAddedStone > 0"
																						size="x-small"
																						class="font-weight-bold text-indigo "
																						prepend-icon="mdi-diamond"
																					>
																						+{{
																							formatNum(record?.weightAddedStone)
																						}}
																					</v-chip>
																				</div>
																				<div>
																					<v-sheet
																						v-if="record?.jewellers && record?.jewellers.length > 0"
																						rounded
																						border="dashed thin"
																						min-width="120"
																						max-width="300"
																						class="pa-1 d-flex flex-row ga-1"
																					>
																						<template
																							v-for="jewelerId in record?.jewellers"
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
																					<v-sheet
																						v-else
																						rounded
																						border="dashed thin"
																						min-width="120"
																						max-width="300"
																						class="pa-2 d-flex flex-row ga-1 text-caption text-error justify-center"
																					>
																						មិនទាន់កំណត់ជាង
																					</v-sheet>
																				</div>
																			</v-sheet>
																		</v-sheet>
																	</template>
																</v-timeline-item>
																
																<!--			</editor-fold>-->
																<!--			<editor-fold desc="Return">-->
																<v-timeline-item
																	v-bind="props"
																	v-if="record.status === 'finished'"
																	:dot-color="isHovering ? 'success': 'white'"
																>
																	<template #icon>
																		<v-icon
																			size="25"
																			:color="isHovering ?'white' : iconReturn(record).color"
																			:icon="iconReturn(record).icon"
																		/>
																	</template>
																	<template #opposite>
																		<UtilUserCreatedByProfile
																			size="small"
																			:width="145"
																			:item="record.updatedByProfile"
																		/>
																	
																	</template>
																	<v-sheet
																		class="d-flex pa-2 rounded cursor-grabbing"
																		:class="isHovering ? `bg-${color}` : ''"
																	>
																		<v-sheet
																			width="130"
																			class="me-1 bg-transparent pa-1"
																		>
																			<UtilDateView
																				:show-time-ago="true"
																				:date="record.updatedAt"
																				format="DD/MM/YY hh:mm A"
																			/>
																		</v-sheet>
																		<v-sheet
																			min-width="140"
																			class="d-flex flex-column ga-1 pa-1 rounded"
																		>
																			<div class="d-flex flex-row justify-space-between align-center">
																							<pre>{{
																									$t('return')
																								}}៖</pre>
																				<span
																					class="text-error"
																					v-if="record.isBroken"
																				>(ខូច)</span>
																				<v-badge
																					offset-x="10"
																					offset-y="3"
																					floating
																					:color="
													Number(record.weightUpdate - record.weightJeweller) > 0 ?  'success' :
												    Number(record.weightUpdate - record.weightJeweller) === 0 ?'blue-grey' : 'error'
												"
																					:model-value="showTransaction"
																				>
																					<template #badge>
													<span class="text-caption font-weight-thin">{{
															Math.abs(Number(record?.weightUpdate - record?.weightJeweller))
														}}</span>
																						<v-icon
																							v-if="Number(record.weightUpdate - record.weightJeweller) > 0"
																							icon="mdi-arrow-up-thick"
																							class="ml-1"
																						/>
																						<v-icon
																							v-if="Number(record.weightUpdate - record.weightJeweller) < 0"
																							icon="mdi-arrow-down-thick"
																							class="ml-1"
																						/>
																					
																					</template>
																					<template #default>
																						<v-chip
																							:color="record.isBroken ? 'red' : 'primary'"
																							variant="elevated"
																							size="small"
																							class="font-weight-bold"
																						>{{
																								formatNum(record?.weightUpdate)
																							}}
																						</v-chip>
																					</template>
																				</v-badge>
																			</div>
																			<div
																				class="text-caption d-flex flex-row align-center ga-1 justify-space-between"
																			>
																				<template v-if="record?.weightRemainingMaterial > 0">
																					<pre>សំណល់គ្រឿង៖</pre>
																					<div
																						v-tooltip:top="`លាយកម្ទេច៖ ${formatNum(record?.weightRemainingMaterialAudit)}`"
																					>
																						{{
																							formatNum(record?.weightRemainingMaterial)
																						}}
																					</div>
																				</template>
																				<template v-if="record?.weightRemainingStone > 0">
																					<pre>សំណល់ត្បូង៖</pre>
																					<div
																					>
																						{{
																							formatNum(record?.weightRemainingStone)
																						}}
																					</div>
																				</template>
																			</div>
																			
																			
																			<div class="text-caption d-flex flex-row justify-space-between">
																								<pre>{{
																										$t('loss')
																									}}៖</pre>
																				<span v-if="record.weightLoss < 0">(លើស ⚠)</span>
																				<v-chip
																					size="x-small"
																					color="error"
																					class="font-weight-bold "
																				>
																					{{
																						formatNum(Math.abs(record?.weightLoss))
																					}}
																				</v-chip>
																			</div>
																		
																		</v-sheet>
																	</v-sheet>
																</v-timeline-item>
																<v-timeline-item
																	v-if="record.status === 'deleted'"
																	dot-color="red"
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
																			width="130"
																			class="me-1"
																		>
																			<UtilDateView
																				:show-time-ago="true"
																				:date="record.updatedAt"
																				format="DD/MM/YYYY hh:mm A"
																			/>
																		</v-sheet>
																		<v-sheet
																			min-width="140"
																			class="d-flex flex-column ga-1 text-error"
																		>
																			<strong>{{
																					$t('deleted')
																				}}</strong>
																		</v-sheet>
																	</div>
																</v-timeline-item>
															</v-hover>
															<v-hover #default="{props,isHovering}">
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
																			width="130"
																			class="me-1"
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
																			<strong>{{
																					$t('freeze')
																				}}</strong>
																			<v-badge
																				offset-x="15"
																				rounded
																				color="white"
																			>
																				<UtilNoteView
																					class="cursor-help"
																					v-bind="props"
																					width="170"
																					textColor="error"
																					:note="record.note || ''"
																				/>
																				<template #badge>
																					<v-icon
																						:size="isHovering ? 35:25"
																						color="error"
																						icon="mdi-alert-circle-outline"
																					>
																					</v-icon>
																				</template>
																			</v-badge>
																		</v-sheet>
																	</div>
																</v-timeline-item>
															</v-hover>
															<!--			</editor-fold>-->
														</LogicEntryCategory>
													</template>
													
													<v-sheet
														v-if="!cast || cast.length == 0 && filterState != 'timeline'"
														class="text-center text-body-2  pt-6"
													>មិនទាន់ពត៏មានចាក់ពុម្ភ!
													</v-sheet>
													<v-sheet
														v-if="cast && cast.length > 0 && entries && entries.length === 0"
														class="text-center text-body-2 border-t pt-6"
													>មិនទាន់ពត៏មានជាង!
													</v-sheet>
													<JewelryProgressTimeline
														v-if="filterState == 'timeline'"
														:timelines="timeline"
													/>
													<div
														class="d-flex  flex-row align-center text-body-2 pa-2"
														v-if="filterState !== 'timeline'"
													>
														<b>{{ $t('total') + $t('average') }}:</b>
														<v-spacer/>
														<span>សំណល់គ្រឿង៖</span>
														<span class="px-2 text-blue-grey ">{{
																formatNum(sumArray(entries, 'weightRemainingMaterial'))
															}}</span>
														
														<span>បាត់៖</span>
														<span
															v-if="sumArray(entries, 'weightLoss') < 0"
															class="px-1 text-caption font-weight-light text-blue-grey"
														>({{ $t('over') }})</span>
														<span class="px-2 text-error font-weight-bold text-body-1">{{
																formatNum(Math.abs(sumArray(entries, 'weightLoss')))
															}}</span>
													</div>
												</div>
											</v-sheet>
										</v-sheet>
									</template>
								</v-timeline-item>
							</v-hover>
						</LogicEntryCategory>
					</template>
				</v-timeline>
			</div>
		</v-sheet>
	</div>
</template>
<style scoped>

</style>