<script
	setup
	lang="ts"
>
const prop = defineProps<{
	count: any,
	value: number,
	main: number,
}>();
const modelValue = computed(() => prop.value / prop.main * 100);

</script>

<template>
	<v-hover #default="{props, isHovering}">
		<v-progress-circular
			:width="isHovering? 12: 8"
			:size="isHovering? 88: 90"
			:color="colorPercent(modelValue)"
			:rotate="360"
			:model-value="modelValue"
			class="cursor-pointer"
			v-bind="props"
			v-tooltip:top="'គិតលើចំនួនគ្រឿងបញ្ចប់'"
		>
			<template #default>
				<div
					class="d-flex flex-column align-center justify-center"
				>
					<div v-if="modelValue < 100">
						<v-chip size="small">{{ formatNumber(modelValue, 'standard', 0) }} %</v-chip>
					</div>
					<strong v-else>
						<v-icon icon="mdi-checkbox-marked-circle-auto-outline"/>
					</strong>
					<div class="text-black"><b class="text-success">{{ count.jewelryFinished }}</b>/{{
							count.jewelryCount
						}}
					</div>
				</div>
			
			</template>
		</v-progress-circular>
	</v-hover>
</template>

<style scoped>

</style>