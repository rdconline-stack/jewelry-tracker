<script
	setup
	lang="ts"
>
const prop = defineProps<{
	percent: number;
}>();
const color = computed(() => {
	if (prop.percent > 45) {
		return 'red'
	} else if (prop.percent > 20) {
		return 'orange-darken-4'
	} else if (prop.percent > 10) {
		return 'orange-darken-1'
	} else if (prop.percent > 0) {
		return 'success'
	}
})
</script>

<template>
	<v-chip
		:color
		size="small"
		class="font-weight-bold"
	>{{ formatNumber(percent, 'standard', 1) }}%
	</v-chip>
</template>

<style scoped>

</style>