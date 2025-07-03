<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'selected'): void
}>()

const prop = defineProps<{
	item: any;
}>()
const state = computed(() => {
	if (prop.item.totalFinished == prop.item.totalCount) {
		if (prop.item.statementApprovedCount || prop.item.statementPendingCount) {
			return 'check'
		}
		return 'available'
	}
	return false
})
</script>

<template>
	<v-hover #default="{isHovering, props}">
		<div
			v-bind="props"
			class="fill-height cursor-pointer py-1"
			@click="emit('selected')"
		>
			<v-card
				v-if="state == 'available'"
				variant="tonal"
				color="blue-grey"
				:border="isHovering?2: 0"
				class="d-flex flex-column ga-2 justify-center align-center  fill-height mx-auto"
				:class="{'font-weight-bold': isHovering}"
			>
				<div>អាចទូទាត់កម្ទេច</div>
				<v-icon
					size="large"
					icon="$debris"
				/>
			</v-card>
			<v-card
				v-if="state == 'check'"
				:model-value="percent(item.statementApprovedCount , item.statementApprovedCount + item.statementPendingCount)"
				rounded="lg"
				:variant="isHovering ? 'outlined' : 'text'"
			>
				<v-card-text class="d-flex flex-column ga-2 align-center">
					<v-progress-linear
						height="10"
						:color="colorPercent(percent(item.statementApprovedCount , item.statementApprovedCount + item.statementPendingCount))"
						:model-value="percent(item.statementApprovedCount , item.statementApprovedCount + item.statementPendingCount)"
						rounded="lg"
					>
					</v-progress-linear>
					
					<v-sheet
						class="d-flex flex-row justify-space-between"
					>
				<span class="text-caption">
					បញ្ជីទទួល៖
				</span>
						<span> <b class="px-1">{{ item.statementApprovedCount }}</b>  /</span>
						<span
							class="text-medium-emphasis pl-1"
						>{{ item.statementPendingCount + item.statementApprovedCount }}
				</span>
					</v-sheet>
				</v-card-text>
			</v-card>
			<v-card
				:variant="isHovering ? 'flat':'tonal'"
				color="error"
				class="d-flex flex-column align-center justify-center fill-height ga-2"
				v-if="!state"
			>
				<span>{{ $t('inProgress') }}</span>
				<v-icon icon="mdi-progress-wrench"/>
			
			</v-card>
		</div>
	</v-hover>
</template>

<style scoped>

</style>