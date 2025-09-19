<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	readonly?: boolean,
	hideDetails?: boolean;
	rq?: boolean;
}>(), {
	readonly: false,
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
		:readonly
		min-width="120"
		:items="stoneTypes"
		item-value="id"
		item-title="name"
		chips
		:clearable="!readonly"
		:hide-details
		:rules="[
			 v => (rq ? !!v || $t('needPick') : true)
		]"
		v-model="modelValue"
	/>
</template>

<style scoped>

</style>