<script
	setup
	lang="ts"
>

defineProps<{
	item: any
}>();
const categoryMap = useState<any>('entryCategoryMap');

</script>

<template>
	<v-card
		border
		:min-width="300"
		:max-width="400"
		elevation="0"
		class="text-body-2"
	>
		<v-row
			class="ma-0 pa-1"
			dense
			no-gutters
		>
			<v-col>
				<div
					class="d-flex align-center ga-1"
					v-tooltip="'ទម្ងន់ទាំងមូលនៅក្នុងកញ្ចប់'"
				>
					<v-icon
						color="indigo"
						size="small"
						icon="mdi-weight"
					/>
					{{ $t('init') }}៖
					<v-chip
						size="small"
						class="font-weight-bold "
					> {{
							formatNum(item.weightInit)
						}}
					</v-chip>
				</div>
				<div class="d-flex align-center ga-1">
					<v-icon
						color="error"
						icon="mdi-pin"
						size="small"
					/>
					{{ $t('spare') }}៖ <span class="text-red-accent-4">{{ formatNum(item.weightSpare) }}</span></div>
				<div class="d-flex align-center ga-1">
					<v-icon
						icon="mdi-account"
						size="small"
						color="warning"
					/>
					<span>{{ $t('jeweller') }}៖</span>
					<b class="text-accent">{{ formatNum(item.weightJeweller) }}</b>
				</div>
			</v-col>
			<v-col
				cols="7"
			>
				<div class="d-flex flex-row align-center ga-1 justify-space-between ">
					<v-icon
						size="small"
						icon="mdi-plus-minus-variant"
					/>
					<span>{{ $t('material') }}:</span>
					<v-spacer/>
					<v-icon
						size="small"
						icon="mdi-arrow-top-right-thick"
					/>
					<v-sheet
						width="40"
						class="text-orange-accent-4 text-end font-weight-bold"
					>
						{{ formatNumber(item.weightAddedMaterial, 'standard', 1) }}
					</v-sheet>
					,
					<v-icon
						size="small"
						icon="mdi-arrow-bottom-left-thick"
					/>
					<v-sheet
						width="40"
						class="text-indigo-accent-4 text-end font-weight-bold"
					>
						{{ formatNumber(item.weightRemainingMaterial, 'standard', 1) }}
					</v-sheet>
				</div>
				<!--<editor-fold desc="Stone">-->
				<div
					v-if="categoryMap[item.categoryId].stage.toLowerCase() === 'setting'"
					class="d-flex flex-row align-center justify-space-between ga-1 "
				>
					<v-icon
						size="small"
						icon="mdi-diamond-stone"
					/>
					<span>{{ $t('stone') }}:</span>
					<v-spacer/>
					<v-icon
						size="small"
						icon="mdi-arrow-top-right-thick"
					/>
					<v-sheet
						width="40"
						class="text-orange-accent-4 text-end font-weight-bold text-caption"
					>
						{{ formatNumber(item.weightAddedStone, 'standard', 1) }}
					</v-sheet>
					,
					<v-icon
						size="small"
						icon="mdi-arrow-bottom-left-thick"
					/>
					<v-sheet
						width="40"
						class="text-indigo-accent-4 text-end font-weight-bold text-caption"
					>
						{{ formatNumber(item.weightRemainingStone, 'standard', 1) }}
					</v-sheet>
				</div>
				<!--</editor-fold>-->
				<v-spacer/>
				<div
					class="d-flex flex-row align-center justify-space-between ga-1"
				>
					<v-icon
						size="small"
						icon="mdi-grain"
					/>
					<span>{{ $t('debris') }}:</span>
					<v-spacer/>
					<v-chip
						size="small"
						class="text-black font-weight-bold"
					
					>
						{{ formatNumber(item.weightRemainingMaterialAudit, 'standard', 1) }}
					</v-chip>
					<v-sheet
						class="font-weight-bold"
						min-width="40"
					>
						{{ formatNumber(item.remainingAuditPercent, 'standard', 1) }} %
					</v-sheet>
				</div>
			</v-col>
		</v-row>
		<v-alert
			:color="item.weightLoss > 0 ? 'primary' : 'error' "
			border="start"
			variant="tonal"
			density="compact"
		>
			<div
				class="d-flex flex-row align-center ga-1"
			>
				<v-icon icon="mdi-account-arrow-left-outline"/>
				<b>ទទួលសរុប៖</b>
				<v-sheet
					width="60"
					class="font-weight-bold text-end"
				>{{ formatNumber(item.weightUpdate, 'standard', 1) }}
				</v-sheet>
				|
				<div
					class="flex-fill text-caption d-flex align-center ga-2 text-right justify-end "
					v-if="item.status === 'closable' || item.status === 'closed'"
				>
					<span v-if="item.weightLoss > 0">បាត់ ៖</span>
					<span v-if="item.weightLoss < 0">លើស ៖</span>
					<v-card
						rounded
						width="50"
						elevation="0"
						class="text-center font-weight-bold "
						:class="`text-${percentColor(item.lossPercent)}`"
					>
						{{ formatNumber(Math.abs(item.weightLoss), 'standard', 1) }}
					</v-card>
					<v-sheet
						min-width="50"
						class="text-black text-start"
					>{{ formatNumber(item.lossPercent, 'standard', 1) }} %
					</v-sheet>
				
				</div>
			</div>
		</v-alert>
	</v-card>
</template>

<style scoped>

</style>