<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'selected'): void
}>()
const isComplementCast = computed<boolean>(() => prop.item.totalCount == prop.item.complementCount);
const isCastStatement = computed(() => !!(prop.item.statementApprovedCount || prop.item.statementPendingCount))
</script>

<template>
	<v-hover #default="{ isHovering, props}">
		<v-card
			v-bind="props"
			:elevation="isHovering ? 6 : 0"
			min-height="80"
			width="260"
			border
			rounded
			class="d-flex flex-column ga-1 pa-2 text-body-2"
			:class="item.isClosed? 'bg-green-lighten-5': ''"
			@click="emit('selected')"
		>
			<div class="d-flex flex-row justify-space-between">
				<div class="d-flex flex-column align-start ga-1 flex-fill">
					<v-badge
						color="grey"
						content="ខូច"
						:model-value="item.status == 'broken'"
					>
						<div class="d-flex flex-row align-center ga-2">
							<v-chip
								variant="flat"
								color="primary"
							>{{ item.remark }}
							</v-chip>
							<span
								v-if="isComplementCast"
								class="text-error text-caption"
							>(គ្រឿងខ្វះសុទ្ធ)</span></div>
					</v-badge>
					<v-badge
						inline
						:model-value="item.isClosed"
						color="success"
						content="ទូទាត់រូច"
					>
						<div>{{ item.entryNumber }}</div>
					</v-badge>
					<div>
						<UtilMaterialView
							size="small"
							variant="tonal"
							:code="item.materialCode"
							:level="item.netLevel"
						/>
						<span
							class="font-weight-light text-caption"
							v-tooltip:top="'កម្រិតចាក់ជាក់ស្តែង'"
						>({{ item.actualNetLevel }}%)</span>
					</div>
				</div>
				<CastActionProgressCastCount
					:is-broken="item.status == 'broken'"
					:total-finished="item.totalFinished"
					:total-count="item.totalCount"
					:total-broken="item.totalBroken"
				/>
			</div>
			<div class="d-flex flex-row  justify-space-between align-center text-body-2">
				<pre>{{ $t('handleBy') }}:</pre>
				<div v-if="item.handleBy">
					<v-sheet
						rounded
						class="pa-1 d-flex flex-row align-center ga-1 px-2 bg-indigo-lighten-5"
					>
						<v-avatar size="40">
							<template #default>
								<UtilImage
									:src="item.handleByProfile.avatarUrl"
									:height="40"
									:width="40"
								></UtilImage>
							</template>
						</v-avatar>
						<div class="font-weight-medium">{{ item.handleByProfile.fullName }}</div>
					</v-sheet>
				</div>
				<v-sheet
					height="48"
					class="text-error bg-transparent text-center d-flex justify-center align-center"
					v-else
				>{{ $t('notAssigned') }}
				</v-sheet>
			</div>
			
			<v-divider class="my-1"/>
			<h5>ផ្នែកពុម្ភ៖</h5>
			<div class="d-flex flex-row justify-space-between ">
				<pre>{{ $t('actual') }}:</pre>
				<v-spacer/>
				<div class="font-weight-bold text-body-2">{{ formatNum(item.weightActual) }}</div>
			</div>
			<div class="d-flex flex-row justify-space-between ">
				<pre>{{ $t('result') }}:</pre>
				<v-spacer/>
				<div class="font-weight-bold text-body-2">{{ formatNum(item.weightResult) }}</div>
			</div>
			<div class="d-flex flex-row justify-space-between ">
				<pre>{{ $t('root') }}:</pre>
				<v-spacer/>
				<div class="font-weight-bold text-body-2 text-purple">{{ formatNum(item.weightRoot) }}</div>
			</div>
			<div class="d-flex flex-row justify-space-between ">
				<pre>{{ $t('jw') }}:</pre>
				<v-spacer/>
				<div class="font-weight-bold text-body-2 text-indigo">{{ formatNum(item.weightJewelry) }}</div>
			</div>
			<div class="d-flex flex-row justify-space-between  align-center ga-2">
				<pre>{{ $t('cut') }}:</pre>
				<v-spacer/>
				<span
					v-if="item.weightCutLoss < 0"
					class="mr-1 text-caption"
				>លើស⚠</span>
				<v-chip
					size="small"
					color="error"
				> {{ formatNum(Math.abs(item.weightCutLoss)) }}
				</v-chip>
				<div class="font-weight-bold text-body-2 text-indigo">{{
						formatNum(Math.abs(item.weightJewelryCut))
					}}
				</div>
			</div>
			<div class="d-flex flex-row justify-space-between  align-center ga-2">
				<pre>{{ $t('debris') }} <v-icon
					icon="$debris"
					size="small"
				/>:</pre>
				
				<v-spacer/>
				<span
					v-if="item.weightDebris < 0"
					class="mr-1 text-caption"
				>លើស⚠</span>
				<v-chip
					size="small"
					variant="flat"
					class=" text-body-2"
					color="orange-darken-1"
				>{{ formatNum(Math.abs(item.weightDebris)) }}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between align-center ga-2">
				<pre>{{ $t('loss') }}:</pre>
				<v-spacer/>
				<span
					v-if="item.weightTotalLoss < 0"
					class="text-caption"
				>លើស⚠</span>
				<div class="font-weight-bold text-body-2 text-error">
					{{
						formatNum(Math.abs(item.weightTotalLoss))
					}}
				</div>
			</div>
			<v-divider class="my-1"/>
			<template v-if="!isComplementCast"><h5>ផ្នែកជាង៖</h5>
				<div class="d-flex flex-row justify-space-between align-center ga-2">
					<pre>{{ $t('return') }}:</pre>
					<v-spacer/>
					<div class="text-body-2 text-primary">
						{{
							formatNum(item.entryWeightRemainingMaterial)
						}}
					</div>
				</div>
				<div class="d-flex flex-row justify-space-between align-center ">
				<pre>{{ $t('mix') + $t('debris') }} <v-icon
					icon="$debris"
					size="small"
				/>:</pre>
					<v-spacer/>
					<v-chip
						size="small"
						class="text-body-2 text-primary text-caption font-weight-bold"
					>
						{{ formatNum(item.entryWeightRemainingMaterialAudit) }}
					</v-chip>
				</div>
				<div class="d-flex flex-row justify-space-between align-center ga-2">
					<pre>{{ $t('loss') }}:</pre>
					<v-spacer/>
					<span
						v-if="item.entryWeightLoss < 0"
						class="text-caption"
					>លើស⚠</span>
					<div class=" text-body-2 text-error">
						{{
							formatNum(Math.abs(item.entryWeightLoss))
						}}
					</div>
				</div>
				<v-divider class="my-1"/>
				<div class="d-flex flex-row justify-space-between align-center ga-2">
					<pre>{{ $t('total') + $t('loss') }}:</pre>
					<v-spacer/>
					<span
						v-if="(item.entryWeightLoss + item.weightTotalLoss) < 0"
						class="text-caption"
					>លើស⚠</span>
					<div class="font-weight-bold text-body-2 text-error">
						{{
							formatNum(Math.abs(item.entryWeightLoss + item.weightTotalLoss))
						}}
					</div>
				</div>
				<v-divider class="my-1"/>
				<div class="d-flex flex-row align-center">
					<pre>បញ្ជីកម្ទេច៖</pre>
					<v-spacer/>
					<div v-if="isCastStatement"><span>{{ item.statementApprovedCount }}</span>/<b>{{
							item.statementApprovedCount + item.statementPendingCount
						}}</b>
					</div>
					<div
						v-else
						class="text-caption text-error"
					>មិនមានបញ្ជីកម្ទេច
					</div>
				</div>
			</template>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>