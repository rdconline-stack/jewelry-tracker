<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	color?: 'indigo' | 'success' | 'red' | 'black' | 'purple' | string,
	weight?: number;
	percent?: number;
	format?: 'compact' | 'standard' | 'scientific' | 'engineering',
	bold?: boolean,
	fixed?: number,
}>(), {
	fixed: 0,
	color: 'black',
	weight: 0,
	format: 'standard',
	bold: false
});
const progress = (color: number) => {
	if (color < 5) {
		return 'success'
	} else if (color < 15) {
		return 'orange'
	} else if (color < 100) {
		return 'red'
	}
	return 'indigo'
};
const unit = defineModel('unit', {
	default: 'li'
})
</script>

<template>
	<div
		class="d-flex flex-column ga-1 pa-1 align-end"
		v-if="unit=='li'"
	>
		<div
			class="text-subtitle-2"
			
			:class="[bold ? 'font-weight-bold' : '', `text-${color}`]"
		>{{ formatNumber(weight, format, fixed) }}
		</div>
		<div v-if="percent">
			<v-icon
				v-if="percent < 0 || percent > 100"
				icon="mdi-alert-outline"
				color="red"
			/>
			<v-chip
				density="compact"
				variant="tonal"
				class="font-weight-bold text-caption"
				:color="progress(percent)"
			>{{ formatNumber(percent) }} %
			</v-chip>
		</div>
	</div>
	<div
		class="d-flex flex-column ga-1 pa-1 align-end"
		v-if="unit=='gram'"
	>
		<div
			class="text-subtitle-2"
			
			:class="[bold ? 'font-weight-bold' : '', `text-${color}`]"
		>{{ formatNumber(weight / 26.666, format, 3) }} <span v-if="weight > 0">g</span>
		</div>
		<div v-if="percent">
			<v-icon
				v-if="percent < 0 || percent > 100"
				icon="mdi-alert-outline"
				color="red"
			/>
			<v-chip
				density="compact"
				variant="tonal"
				class="font-weight-bold text-caption"
				:color="progress(percent)"
			>{{ formatNumber(percent) }} %
			</v-chip>
		</div>
	</div>
</template>

<style scoped>

</style>