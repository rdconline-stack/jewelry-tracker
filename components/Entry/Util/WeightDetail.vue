<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'update'): void,
	(e: 'record'): void
}>()

const prop = defineProps<{
	item: any
}>();
const categoryMap = useState<any>('entryCategoryMap');
const color = computed(() => {
	
	if (!prop.item.isFinished) {
		if (prop.item.isFrozen) {
			return 'blue-grey'
		}
		return 'accent'
	}
	if (prop.item.isFinished) {
		if (prop.item.isBroken) {
			return 'error'
		}
		return 'success'
	}
	return ''
});
const validateClick = computed(() => {
	return !prop.item.isFinished && !prop.item.isFrozen;
	
})

const classComputed = computed(() => {
	return {
		'bg-accent-light': prop.item.isBroken
	}
})
</script>

<template>
	<v-hover #="{props, isHovering}">
		<template v-if="!item.isFrozen">
			<v-card
				@click="validateClick ? emit('update') : emit('record')"
				v-bind="props"
				:class="classComputed"
				variant="tonal"
				:color
				class="pa-2 d-flex flex-column ga-1"
				rounded
			>
				<div
					class="d-flex flex-row align-center justify-space-between text-caption"
					v-if="categoryMap[item.entryCategoryId].stage.toLowerCase() === 'setting'"
				>
					<v-icon
						size="small"
						icon="mdi-diamond-stone"
					/>
					<v-spacer/>
					បន្ថែម៖ <b class="text-primary px-">+ {{
						formatNumber(item.weightAddedStone, 'standard', 1)
					}}</b>
					,
					ទទួល៖ <span class="text-error px-1"> -
					{{
						formatNumber(item.weightRemainingStone, 'standard', 1)
					}}</span>
				
				</div>
				<div
					v-if="item.status === 'finished'"
					class="d-flex flex-row align-center justify-space-between text-caption ga-4"
				>
					<span>បំរែបំរួលទម្ងន់៖</span>
					<v-spacer/>
					<div :class="[item.weightLossEstimate > 0 ? 'text-error' : item.weightLossEstimate < 0 ? 'text-indigo' : '']">
						{{
							item.weightLossEstimate > 0 ? 'បាត់' : item.weightLossEstimate < 0 ? 'លើស' : ''
						}}
					</div>
					<v-sheet
						variant="flat"
						class="font-weight-bold pr-1"
						width="50"
						color="white"
					>{{ formatNum(Math.abs(item.weightLossEstimate), 'standard', 1) }}
					</v-sheet>
				</div>
				<div class="d-flex flex-row align-center justify-space-between">សរុបទទួល៖
					<v-chip
						v-if="item.isBroken"
						color="error"
						variant="flat"
						size="small"
					>{{ $t('broken') }}
					</v-chip>
					<v-chip
						variant="flat"
						v-if="item.status=== 'finished'"
						size="small"
						class=" font-weight-bold"
					>{{ formatNum(item.weightUpdate) }}
					</v-chip>
					<v-chip
						v-else
						variant="flat"
						size="small"
						text="មិនទាន់ទទួល"
						append-icon="mdi-alert"
					>
					</v-chip>
				</div>
			</v-card>
		</template>
		<template v-else>
			<v-badge
				offset-x="15"
				rounded
				color="white"
			>
				<UtilNoteView
					@click="emit('record')"
					v-bind="props"
					width="170"
					textColor="error"
					:note="item.note || ''"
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
		</template>
	</v-hover>
</template>

<style scoped>

</style>