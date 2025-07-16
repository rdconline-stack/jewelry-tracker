<script
	setup
	lang="ts"
>

defineProps<{ jw: any }>();
const emit = defineEmits<{
	(e: 'selected'): void;
}>()

</script>

<template>
	<v-hover #default="{isHovering, props}">
		<v-card
			@click="emit('selected')"
			v-bind="props"
			class="pa-1 text-body-2 cursor-pointer"
			:border="!isHovering"
			:elevation="isHovering ? 4: 0"
			width="371"
			:variant="jw.isFinished ?'tonal': 'text'"
		>
			<div class="d-flex flex-row ga-1 pb-1">
				<div class="d-flex flex-column ga-1 flex-fill">
					<v-badge
						inline
						color="error"
						:content="$t('broken')"
						:model-value="jw.manufacturingStageStatus == 'BROKEN'"
					>
						<div class="text-primary py-1">{{
								jw.jewelryCode
							}}
						</div>
					</v-badge>
					<LogicJewelryCategory
						v-if="jw.categoryId"
						:id="jw.categoryId"
						#="{description}"
					>
						<div class="pl-1 font-weight-bold ">{{ description }}</div>
					</LogicJewelryCategory>
					<LogicCustomer
						:id="jw.customerId"
						#="{customerName, group}"
					>
						<div class="text-caption pl-1">
							<b>{{ group }}</b>
							<span>-{{ customerName }}</span>
						</div>
					</LogicCustomer>
					<div class="pl-1">ទម្ងន់កាត់៖ <b class="text-accent">{{
							formatNum(jw.weightResult)
						}}</b></div>
					<div class="pl-1">ទម្ងន់ចុងក្រោយ៖ <b class="text-primary">{{
							formatNum(jw.lastJewelryUpdatedWeight)
						}}</b></div>
				</div>
				<v-img
					rounded
					width="140"
					height="120"
					:lazy-src="useImageUrl(jw.avatarUrl, 45, 45)"
					:src="useImageUrl(jw.avatarUrl, 220, 220)"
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
			</div>
			
			<LogicJewelryStage
				:value="jw.manufacturingStage"
				#default="{stageMap}"
			>
				<v-divider/>
				<v-card-actions
					v-if="stageMap"
					class="text-center d-flex flex-row justify-space-evenly rounded align-center"
				>
					<v-spacer></v-spacer>
					<v-icon
						:color="stageMap.color"
						:icon="stageMap.icon"
					/>
					<span>{{ stageMap.title ? $t(stageMap?.title) : '' }}</span>
					<v-spacer></v-spacer>
					<v-divider vertical/>
					<v-spacer></v-spacer>
					<v-sheet width="80">
						<v-progress-linear
							:color="jw.isFinished ?'success': 'accent'"
							:model-value="100"
							:height="30"
							:striped="!jw.isFinished"
						>
							<template #default>
													<span
														v-if="jw.isFinished"
														class="text-caption text-white"
													>បិទបញ្ចប់</span>
							</template>
						</v-progress-linear>
					</v-sheet>
					<v-spacer></v-spacer>
					<!--										<v-chip-->
					<!--											label-->
					<!--											size="small"-->
					<!--											color="success"-->
					<!--											v-if=" jw.isFinished "-->
					<!--										>-->
					<!--											<v-icon-->
					<!--												icon="mdi-label"-->
					<!--												start-->
					<!--											></v-icon>-->
					<!--											បិទបញ្ចប់-->
					<!--										</v-chip>-->
				</v-card-actions>
			</LogicJewelryStage>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>