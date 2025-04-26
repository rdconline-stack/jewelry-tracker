<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'selected'): void
}>()
</script>

<template>
	<v-hover #default="{ isHovering, props}">
		<v-card
			v-bind="props"
			:elevation="isHovering ? 6 : 0"
			min-height="80"
			width="228"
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
						<v-chip
							variant="flat"
							color="primary"
						>{{ item.remark }}
						</v-chip>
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
			<div class="d-flex flex-row  justify-space-between align-center">
				<pre>{{ $t('handleBy') }}:</pre>
				<div v-if="item.handleBy">
					<v-sheet
						rounded
						class="pa-1 d-flex flex-row align-center ga-1 px-2 bg-indigo-lighten-5"
						size="large"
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
						<div class="font-weight-bold">{{ item.handleByProfile.fullName }}</div>
					</v-sheet>
				</div>
				<v-sheet
					height="48"
					class="text-error bg-transparent text-center d-flex justify-center align-center"
					v-else
				>{{ $t('notAssigned') }}
				</v-sheet>
			</div>
			
			<v-divider class="mb-2"/>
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
				<pre>{{ $t('debris') }}:</pre>
				<v-spacer/>
				<span
					v-if="item.weightDebris < 0"
					class="mr-1 text-caption"
				>លើស⚠</span>
				<v-chip
					variant="flat"
					class=" text-body-2"
					color="orange-darken-1"
					prepend-icon="mdi-recycle"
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
			<div class="d-flex flex-row justify-space-between align-center ga-2">
				<pre>{{ $t('entry') }}:</pre>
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
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>