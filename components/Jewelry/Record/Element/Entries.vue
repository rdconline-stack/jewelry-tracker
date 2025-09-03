<script
	setup
	lang="ts"
>

import {calculateDuration} from "~/types/util";
import {PrintEntry} from "#components";

const entries = defineModel({
	default: []
})
const showTransaction = ref(true)
const colorStatus = (status: string) => {
	if (!status) return;
	switch (status) {
		case "finished":
			return "success";
		
		case "frozen":
			return "warning";
		default:
			return '';
	}
};


const dialog = ref(false);
const component = shallowRef();
const bindData = shallowRef({
	event: {},
	prop: {}
});

const entryDetail = (e: any) => {
	component.value = PrintEntry;
	
	
}

</script>

<template>
	<div>
		<v-timeline
			dot-color="white"
			density="comfortable"
			line-thickness="1"
			align="start"
		>
			<slot name="cast"></slot>
			<template v-for="(e, index) in (entries || []).filter(entry => entry.status !== 'deleted')">
				<LogicEntryCategory
					:id="e.categoryId"
					#="{title, icon, color, entry}"
				>
					<v-timeline-item fill-dot>
						<template #opposite>
							<v-sheet
								min-width="160"
								class="text-body-2  d-flex flex-column pl-2"
							>
								<div><span>{{ index + 1 }}.</span>
									<span class="font-weight-bold">{{ title }}</span>
								</div>
								<div
									class="text-caption text-primary"
									@click="entryDetail(e)"
								>#{{ e.entryNumber }}
								</div>
								<div
									class="text-caption"
									v-if="e.status=== 'finished'"
								>
									<v-icon icon="mdi-radius"/>
									:
									<b class="text-accent">
										{{
											calculateDuration(new Date(e.createdAt), new Date(e.updatedAt)).displayDate
										}}
									</b>
								</div>
							</v-sheet>
						</template>
						<template #icon>
							<!--							<v-badge-->
							<!--								:model-value="entry.isRecyclable"-->
							<!--								color="accent"-->
							<!--								icon="mdi-recycle-variant"-->
							<!--							>-->
							<!--							</v-badge>-->
							<v-avatar
								variant="outlined"
								:color
								:icon
							/>
						</template>
						<template #default>
							<v-timeline
								truncate-line="end"
								density="compact"
								size="x-small"
								align="start"
								:line-color="colorStatus(e.status)"
							>
								<template #default>
									<v-timeline-item
										dot-color="white"
										icon="mdi-arrow-bottom-right-thick"
										class="text-body-2"
									>
										<template #default>
											<div class="d-flex flex-row">
												<v-sheet
													class="me-1 d-flex flex-column ga-1"
												>
													<UtilUserCreatedByProfile
														size="small"
														:item="e.createdByProfile"
														:show-time-ago="true"
														:date="e.createdAt"
														format="DD/MM/YY hh:mm A"
													/>
													<div
														v-if="e.photoUrls"
														class="d-flex flex-row ga-1"
													>
														<template v-for="url in e.photoUrls.split(';').filter(url => url.length > 0)">
															<UtilImgWithHover
																v-if="url"
																location="bottom center"
																width="50"
																height="50"
																:src="url"
																init-size="120"
															/>
														</template>
													</div>
												</v-sheet>
												<div class="d-flex flex-column ga-1">
													<v-sheet
														min-width="140"
														class="d-flex flex-row justify-space-between align-center"
													>
														<pre>{{ $t('give') }}៖</pre>
														<div class="font-weight-bold">
															{{ formatNum(e?.weightJeweller) }}
														</div>
													</v-sheet>
													<v-sheet
														class="d-flex flex-row align-center justify-space-between text-caption"
														v-if="e?.weightComplement > 0 || e.weightSpare > 0"
													>
														<v-badge
															color="error"
															floating
															dot
														>
															<pre>{{ $t('complement') }}៖</pre>
														</v-badge>
														<b class="font-weight-bold text-indigo"> + {{
																formatNum(e?.weightComplement)
															}}</b>
													</v-sheet>
													<div
														class="text-caption d-flex flex-row justify-space-between"
														v-if="e?.weightAddedMaterial > 0 || e?.weightAddedStone > 0"
													>
														<pre>{{ $t('add') }}៖</pre>
														<v-chip
															v-if="e?.weightAddedMaterial > 0"
															size="x-small"
															class="font-weight-bold text-indigo "
														
														>
															+{{ formatNum(e?.weightAddedMaterial) }}
														</v-chip>
														<v-chip
															v-if="e?.weightAddedStone > 0"
															size="x-small"
															class="font-weight-bold text-indigo "
															prepend-icon="mdi-diamond"
														>
															+{{ formatNum(e?.weightAddedStone) }}
														</v-chip>
													</div>
													<div>
														<v-sheet
															v-if="e?.jewellers && e?.jewellers.length > 0"
															rounded
															border="dashed thin"
															min-width="120"
															max-width="300"
															class="pa-1 d-flex flex-row ga-1"
														>
															<template
																v-for="jewelerId in e?.jewellers"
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
												</div>
											</div>
										</template>
									</v-timeline-item>
									<v-timeline-item
										v-if="e.status== 'finished'"
										dot-color="success"
										fill-dot
										icon="mdi-check"
										class="text-body-2"
									>
										<template #default>
											<div class="d-flex flex-row">
												<v-sheet
													class="me-1 d-flex flex-column ga-1"
												>
													<UtilUserCreatedByProfile
														size="small"
														:item="e.updatedByProfile"
														:show-time-ago="true"
														:date="e.updatedAt"
														format="DD/MM/YY hh:mm"
													/>
												</v-sheet>
												<v-sheet
													min-width="140"
													class="d-flex flex-column ga-1 pa-1 rounded"
												>
													<div class="d-flex flex-row justify-space-between align-center">
														<pre>{{ $t('return') }}៖</pre>
														<span
															class="text-error"
															v-if="e.isBroken"
														>(ខូច)</span>
														<v-badge
															offset-x="10"
															offset-y="3"
															floating
															:color="
																Number(e.weightUpdate - e.weightJeweller) > 0 ?  'success' :
															    Number(e.weightUpdate - e.weightJeweller) === 0 ?'blue-grey' : 'error'
															"
															:model-value="showTransaction"
														>
															<template #badge>
																	<span class="text-caption font-weight-thin">
																		{{
																			Math.abs(Number(e?.weightUpdate - e?.weightJeweller))
																		}}
																	</span>
																<v-icon
																	v-if="Number(e.weightUpdate - e.weightJeweller) > 0"
																	icon="mdi-arrow-up-thick"
																	class="ml-1"
																/>
																<v-icon
																	v-if="Number(e.weightUpdate - e.weightJeweller) < 0"
																	icon="mdi-arrow-down-thick"
																	class="ml-1"
																/>
															
															</template>
															<template #default>
																<v-chip
																	label
																	:color="e.isBroken ? 'red' : 'primary'"
																	variant="elevated"
																	size="small"
																	class="font-weight-bold"
																>{{
																		formatNum(e?.weightUpdate)
																	}}
																</v-chip>
															</template>
														</v-badge>
													</div>
													<div
														class="text-caption d-flex flex-row align-center ga-1 justify-space-between"
													>
														<template v-if="e?.weightRemainingMaterial > 0">
															<pre>សំណល់គ្រឿង៖</pre>
															<div
																v-tooltip:top="`លាយកម្ទេច៖ ${formatNum(e?.weightRemainingMaterialAudit)}`"
															>
																{{
																	formatNum(e?.weightRemainingMaterial)
																}}
															</div>
														</template>
														<template v-if="e?.weightRemainingStone > 0">
															<pre>សំណល់ត្បូង៖</pre>
															<div
															>
																{{
																	formatNum(e?.weightRemainingStone)
																}}
															</div>
														</template>
													</div>
													
													
													<div class="text-caption d-flex flex-row justify-space-between">
																								<pre>{{
																										$t('loss')
																									}}៖</pre>
														<span v-if="e.weightLoss < 0">(លើស ⚠)</span>
														<v-chip
															size="x-small"
															color="error"
															class="font-weight-bold "
														>
															{{
																formatNum(Math.abs(e?.weightLoss))
															}}
														</v-chip>
													</div>
												
												</v-sheet>
											</div>
										</template>
									</v-timeline-item>
									<v-timeline-item
										v-if="e.status== 'in_progress'"
										fill-dot
										dot-color="blue-grey"
										icon="mdi-lock"
									>
										<v-card variant="tonal">
											<v-card-title class="text-body-2">
												<div class="font-weight-bold">កំពុង{{ title }}</div>
												<div
													class="text-green-darken-3 text-h6"
													:class="countsBetweenTwoDate(new Date(e.createdAt), new Date()) > 0 ? 'text-error': ''"
												>
													{{
														calculateDuration(new Date(e.createdAt), new Date()).displayDate
													}}
												</div>
											</v-card-title>
										</v-card>
									</v-timeline-item>
									<v-timeline-item
										rounded
										v-if="e.status== 'frozen'"
										fill-dot
										dot-color="error"
										icon="mdi-help-rhombus-outline"
									>
										<v-card
											rounded
											color="accent"
											variant="outlined"
											border="dashed"
										>
											<v-card-title class="text-body-2">
												<div class="text-medium-emphasis">{{ e.note }}</div>
												<div
													class="text-green-darken-3 text-h6"
													:class="countsBetweenTwoDate(new Date(e.updatedAt), new Date()) > 0 ? 'text-error': ''"
												>
													{{
														calculateDuration(new Date(e.updatedAt), new Date()).displayDate
													}}
												</div>
											</v-card-title>
										</v-card>
									</v-timeline-item>
								</template>
							</v-timeline>
						</template>
					</v-timeline-item>
				</LogicEntryCategory>
			</template>
		</v-timeline>
	</div>
	<v-dialog
		width="auto"
		v-model="dialog"
	>
		<component
			:is="component"
			v-bind="bindData.prop"
			v-on="bindData.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>