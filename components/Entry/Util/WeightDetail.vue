<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>();
const categoryMap = useState<any>('entryCategoryMap');
</script >

<template >
	<v-hover #="{props, isHovering}">
		<v-sheet
			:class="{'bg-indigo-lighten-5': isHovering, 'bg-red-lighten-4': item.isBroken}"
			v-bind="props"
			class="border-dashed pa-2 d-flex flex-column ga-1"
			border
			rounded
		>
			<div
				class="d-flex flex-row align-center justify-space-between text-caption"
				v-if="categoryMap[item.entryCategoryId].stage.toLowerCase() === 'setting'"
			>
				<v-icon
					size="x-small"
					icon="mdi-diamond-stone"
				/>
				(បន្ថែមត្បូង៖ <b class="text-indigo">+ {{
					formatNumber(item.weightAddedStone, 'standard', 1)
													 }}</b >
				,
				ទទួលត្បូង៖ <span class="text-error"> -
					{{
					formatNumber(item.weightRemainingStone, 'standard', 1)
													 }}</span >
				)
			</div >
			<div
				v-if="item.status === 'finished'"
				class="d-flex flex-row align-center justify-space-between text-caption ga-4"
			>
				<span >បំរែបំរួលទម្ងន់៖</span >
				<v-spacer />
				<div :class="[item.weightLossEstimate > 0 ? 'text-error' : item.weightLossEstimate < 0 ? 'text-indigo' : '']">
					{{
						item.weightLossEstimate > 0 ? 'បាត់' : item.weightLossEstimate < 0 ? 'លើស' : ''
					}}
				</div >
				<v-card
					variant="text"
					class="font-weight-bold"
					width="50"
				>{{ formatNumber(Math.abs(item.weightLossEstimate), 'standard', 1) }}
				</v-card >
			</div >
			<div class="d-flex flex-row align-center justify-space-between">សរុបទទួល៖
				<v-chip
					v-if="item.isBroken"
					color="error"
					variant="flat"
					size="small"
				>{{ $t('broken') }}
				</v-chip >
				<v-chip
					v-if="item.status=== 'finished'"
					size="small"
					class="text-indigo-accent-4 font-weight-bold"
				>{{ item.weightUpdate }}
				</v-chip >
				<v-chip
					v-else
					size="small"
					color="error"
					text="មិនទាន់ទទួល"
					append-icon="mdi-alert"
				>
				</v-chip >
			</div >
		</v-sheet >
	</v-hover >
</template >

<style scoped>

</style >