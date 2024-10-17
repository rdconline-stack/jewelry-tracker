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
</script >

<template >
	<v-chip
		:variant
		class="text-uppercase font-weight-bold text-uppercase"
		:text="`${code}-${level}%${actualLevel? (' => ' + actualLevel) : ''}`"
		:color="getColor()"
		:size="size"
	></v-chip >
</template >

<style scoped>

</style >