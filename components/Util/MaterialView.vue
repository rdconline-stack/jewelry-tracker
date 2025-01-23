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
		{{ code }}-{{ level }}% <span class="text-indigo">{{ actualLevel ? `=>${actualLevel}%` : '' }}</span>
	</v-chip>
</template>

<style scoped>

</style>