<script
	setup
	lang="ts"
>
const props = defineProps<{
	value: number | string | undefined,
	class?: string
}>();
const v = computed(() => {
	return parseFloat(props.value ?? 0);
})
</script >

<template >
	<span :class="[v >= 0 ? 'text-red' : 'text-blue', props.class]">
		{{ v >= 0 ? $t('loss') : $t('over') }}
	</span >
	<b :class="props.class">&nbsp;{{ Math.abs(v) }}</b >
</template >

<style scoped>

</style >