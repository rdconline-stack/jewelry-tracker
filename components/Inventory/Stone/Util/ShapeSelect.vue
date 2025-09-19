<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	readonly?: boolean;
	itemValue?: 'shapeName' | 'id'
	hideDetails?: boolean;
	rq?: boolean;
}>(), {
	readonly: false,
	itemValue: 'id',
	hideDetails: true,
	rq: false,
})
const shapes = useState<any[]>('stoneShape', () => {
	return []
});
const modelValue = defineModel({
	default: null
})
</script>

<template>
	<v-select
		min-width="270"
		item-title="shapeName"
		:readonly
		:item-value="itemValue"
		:label="$t('shape') + $t('stone')"
		:items="shapes"
		:hide-details
		:clearable="!readonly"
		:rules="[
			 v => (rq ? !!v || $t('needPick') : true)
		]"
		v-model="modelValue"
	>
		<template #item="{props, item}">
			<v-list-item v-bind="props">
				<template #title>
					<span class="text-body-2 text-uppercase font-weight-bold">
					{{ item.raw.shapeName }}</span></template>
				<template #append>
					<v-avatar
						variant="text"
						:image="useImageUrl(item.raw.avatarUrl, 80, 80, 100)"
					/>
				</template>
			</v-list-item>
		</template>
		<template #selection="{item, props}">
			<v-chip
				size="small"
				class="text-uppercase font-weight-bold"
				:append-avatar="useImageUrl(item.raw.avatarUrl, 80,80,120)"
			>{{ item.raw.shapeName }}
			</v-chip>
		</template>
	</v-select>
</template>

<style scoped>

</style>