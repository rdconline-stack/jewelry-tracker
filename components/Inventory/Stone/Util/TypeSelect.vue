<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	hideDetails?: boolean;
	rq?: boolean;
}>(), {
	hideDetails: true,
	rq: false,
})
const modelValue = defineModel({
	default: null
});
const stoneTypes = useState<any[]>('stoneTypes', () => {
	return []
});
</script>

<template>
	<v-select
		:label="$t('type') + $t('stone')"
		min-width="120"
		:items="stoneTypes"
		item-value="id"
		item-title="name"
		chips
		clearable
		:hide-details
		:rules="[
			 v => (rq ? !!v || $t('needPick') : true)
		]"
		v-model="modelValue"
	/>
</template>

<style scoped>

</style>