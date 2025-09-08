<script
	setup
	lang="ts"
>
const prop = defineProps<{
	isFinished: boolean,
	jw: any
}>();
const emit = defineEmits<{
	(e: 'selected', item: any): void
}>();
const gradeMap = useState<any>('jewelryGradeMap', () => {
	return {}
});
const stageMap = useState<any>('StageJewelryMap', () => {
	return {}
});
const materialMap = useState<any>('materialMap', () => {
	return {}
});


</script>

<template>
	<v-hover #default="{props, isHovering}">
		<v-card
			@click="emit('selected', jw)"
			v-bind="props"
			border
			class="text-body-2 cursor-pointer"
			:key="jw.id"
			width="375"
			min-height="250"
			:variant="isHovering? 'tonal': 'text'"
		>
			<v-img
				:cover="!isFinished"
				height="250px"
				:src="useImageUrl(jw.avatarUrl, 220, 220)"
				:lazy-src="useImageUrl(jw.avatarUrl, 20, 20)"
			>
				<template v-slot:placeholder>
					<div class="d-flex align-center justify-center fill-height">
						<v-progress-circular
							color="grey-lighten-4"
							indeterminate
						></v-progress-circular>
					</div>
				</template>
			</v-img>
			<div class="pa-2">
				<div class="d-flex justify-space-between pt-1 px-0">
					<v-badge
						:color="gradeMap[jw.grade]?.color"
						floating
						inline
						:content="jw.grade"
					>
						<span class="text-high-emphasis font-weight-bold">
							{{ jw.code }}
						</span>
					</v-badge>
					<v-spacer/>
					<div
						class="text-medium-emphasis text-caption text-capitalize"
						:class="{'text-error': countsBetweenTwoDate(new Date(jw.createdAt), new Date()) > 10}"
						v-tooltip:top="useDateFormat(jw.updatedAt, 'ddd DD/MM/YYYY hh:mm A').value"
					>{{
							useTimeAgo(jw.updatedAt)
						}}
					</div>
				</div>
				<div class="py-1">
					<v-chip
						variant="outlined"
						class="font-weight-bold"
						size="small"
						:color="materialMap[jw.materialCode]?.color"
					>{{ jw.materialCode }}-{{ jw.netLevel }}%
					</v-chip>
				</div>
				<div>
					<LogicCustomer
						:id="jw.customerId"
						#default="{group, customerName}"
					>
						<span>{{ group }}</span>-<b>{{ customerName }}</b>
					</LogicCustomer>
				</div>
				<div class="text-caption text-primary py-1">
					<LogicJewelryCategory
						:id="jw.categoryId"
						#="{description}"
					>
						{{ description }}
					</LogicJewelryCategory>
					<div></div>
				</div>
				<div
					class="d-flex flex-row justify-space-between mt-1"
					v-if="!isFinished"
				>
					<v-chip
						size="small"
						label
						class="font-weight-bold"
						:append-icon="stageMap[jw.manufacturingStage]?.icon"
						:color="stageMap[jw.manufacturingStage]?.color"
					>{{ $t(stageMap[jw.manufacturingStage]?.title) }}
					</v-chip>
					<v-spacer/>
					<template v-if="jw.updatedWeight">
						<v-icon
							icon="$scale"
							size="small"
						/>
						:
						<v-sheet
							min-width="50"
							class="text-end font-weight-bold  text-accent"
						>{{ formatNum(jw.updatedWeight) }}
						</v-sheet>
					</template>
				</div>
				<div
					v-else
					class="d-flex flex-row  align-center ga-1 "
				>
					<div>ទម្ងន់បញ្ចប់:
						<v-badge
							floating
							:model-value="jw.stockStatus === 'RETURN'"
							color="transparent"
							offset-y="3"
						>
							<template #default><b>{{ formatNum(jw.updatedWeight) }}</b></template>
							<template #badge>
								<JewelryUtilSignReturnWeight/>
							</template>
						</v-badge>
					</div>
					
					<v-spacer/>
					<JewelryUtilSellerAssign
						type="mid"
						:model-value="jw.sellers"
					/>
				</div>
			</div>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>