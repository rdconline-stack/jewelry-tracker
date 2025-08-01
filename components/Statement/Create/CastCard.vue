<script
	setup
	lang="ts"
>

defineProps<{
	cast: any;
	selected: boolean;
}>();
const emit = defineEmits<{
	(e: 'selected'): void
}>();
</script>

<template>
	<v-hover #default="{props, isHovering}">
		<v-card
			@click="selected ?undefined : emit('selected')"
			v-bind="props"
			width="275"
			class="overflow-auto pa-2 cursor-pointer text-body-2 pb-0"
			:variant="(isHovering || selected) ? 'tonal': 'text'"
			:elevation="isHovering ? 3: 0"
			:border="!isHovering"
		>
			<v-row
				dense
				no-gutters
			>
				<v-col
					cols="7"
					class="d-flex flex-column ga-1"
				>
					<div class="d-flex flex-row align-center ga-1">
						<v-sheet
							width="45"
							class="d-flex bg-indigo rounded-xl justify-center py-1"
						>
							{{ cast.remark }}
						</v-sheet>
						<v-badge
							:color="cast.materialCode.toLowerCase() == 's' ? 'grey' : 'accent'"
							floating
							:content="`${cast.materialCode}-${cast.netLevel}%`"
							offset-y="4"
						>
							<span>{{ cast.entryNumber }}</span>
						</v-badge>
					</div>
					<div>
						<span>កាត់៖ </span><b class="text-primary pl-2">{{ formatNum(cast.weightJewelryCut) }}</b>
						<span
							class="pl-1 text-caption text-error"
							v-if="cast.weightCutLoss"
						>
							<span v-if="cast.weightCutLoss < 0">លើស</span>
							<span v-if="cast.weightCutLoss > 0">បាត់</span>
							{{ formatNum(Math.abs(cast.weightCutLoss)) }}
						</span>
					</div>
					<div><span>សំណល់គ្រឿង៖ </span><b class="pl-2">{{ formatNum(cast.entryWeightRemainingMaterial) }}</b>
					</div>
					<div><span>កំទេច♻៖ </span><b class="text-accent pl-2">{{
							formatNum(cast.entryWeightRemainingMaterialAudit)
						}}</b></div>
					<div>
						<span>បាត់ជាង៖ </span>
						<span class="text-error pl-2">
							<span
								class="text-caption text-medium-emphasis"
								v-if="cast.entryWeightLoss < 0"
							>លើស</span>
						{{
								formatNum(Math.abs(cast.entryWeightLoss))
							}}</span>
					</div>
				</v-col>
				<v-col
					align="end"
					cols="5"
				>
					<v-progress-circular
						size="90"
						width="10"
						rotate="360"
						:model-value="percent(cast.totalFinished, cast.totalCount)"
						:color="colorPercent(percent(cast.totalFinished, cast.totalCount))"
					>
						<template #default="{value}">
							<div class="d-flex flex-column align-center">
								<div class="d-flex flex-row align-center">
									<span>{{ cast.totalFinished }}</span> /
									<b>{{ cast.totalCount }}</b>
								</div>
								<v-chip
									size="x-small"
									:text="`${formatNum(value)}%`"
								/>
							</div>
						</template>
					</v-progress-circular>
					<div class="d-flex flex-row align-center justify-end">
						<v-chip
							v-if="!!(cast.statementApprovedCount || cast.statementPendingCount)"
							variant="tonal"
							color="error"
							class="mt-2"
							append-icon="$lock"
							size="small"
						>មានបញ្ជីរួច
						</v-chip>
					</div>
				</v-col>
			</v-row>
			<v-divider class="mt-2"/>
			<div class="d-flex flex-row align-center justify-center">
				<v-checkbox
					class="text-body-2"
					color="primary"
					hide-details
					density="compact"
					:model-value="selected"
				>
					<template #label>
						<div class="text-body-2 text-high-emphasis">ត្រួតពិនិត្យ</div>
					</template>
				</v-checkbox>
			</div>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>