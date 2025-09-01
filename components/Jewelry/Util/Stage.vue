<script
	setup
	lang="ts"
>
const prop = defineProps({
	//index that doesn't want to show
	excludeIndex: {
		type: Array<Number>,
		default: []
	},
	multiple: {
		type: Boolean,
		default: false
	},
	hideDetails: {
		type: Boolean,
		default: false
	}
})
const modelValue = defineModel({
	default: null
});
const stages = computed(() => {
	const st = useJewelry().stages();
	return st.filter((item) => !prop.excludeIndex.includes(item.index))
});
</script>

<template>
	<v-select
		min-width="160"
		max-width="300"
		hide-selected
		item-value="value"
		chips
		clearable
		:multiple
		:label="$t('stage')"
		:items="stages"
		:hide-details="hideDetails"
		v-model="modelValue"
	>
		<template #chip="{item, props}">
			<v-chip
				v-bind="props"
				variant="elevated"
				:append-icon="item.raw.icon"
				:color="item.raw.color"
			>{{ $t(item.title) }}
			</v-chip>
		</template>
		<template #item="{props, item}">
			<v-hover #default="{props:hover, isHovering}">
				<v-list-item
					v-bind="{...props,...hover}"
				>
					<template #title>
						<div
							class="text-body-2"
							
							:class="{'font-weight-bold text-primary':isHovering}"
						>{{ $t(item.title) }}
						</div>
					</template>
					<template #subtitle>
						<span class="text-caption text-medium-emphasis">{{ item.raw.description }}</span>
					</template>
					<template #append>
						<v-avatar
							variant="tonal"
							:icon="item.raw.icon"
							:color="item.raw.color"
						/>
					</template>
				</v-list-item>
			</v-hover>
		</template>
	</v-select>
</template>

<style scoped>

</style>