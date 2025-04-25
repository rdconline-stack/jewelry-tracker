<script
	setup
	lang="ts"
>
interface Props {
	code?: string | null;
	level?: number | null;
	actualLevel?: number | null;
	size?: string;
	variant?: 'tonal' | 'text' | 'flat'
}

const prop = withDefaults(defineProps<Props>(), {
	code: null,
	level: null,
	variant: 'text'
});
const getColor = () => {
	if (prop.code === 'k' || prop.code === 'K') {
		return 'orange-darken-3'
	} else if (prop.code === 's' || prop.code === 'S') {
		return 'grey'
	} else {
		return ''
	}
}
const balance = computed(() => {
	if (prop.level && prop.actualLevel) {
		return formatNum(parseFloat(prop.actualLevel) - parseFloat(prop.level), 'standard', 2) + '%'
	} else {
		return false
	}
})
</script>

<template>
	<v-chip
		density="compact"
		class="text-uppercase font-weight-bold"
		:variant
		:text="`${code}-${level}%${actualLevel? (' => ' + actualLevel) : ''}`"
		:color="getColor()"
		:size="size"
	>
		{{ code }}-{{ level }}%
		<template v-if="actualLevel">
			<v-icon
				color="primary"
				icon="mdi-arrow-right-thin"
			/>
			<span class="font-weight-light text-indigo">{{ actualLevel }}%</span>
		</template>
	</v-chip>
</template>

<style scoped>

</style>