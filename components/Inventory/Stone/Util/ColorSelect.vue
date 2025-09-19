<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	readonly?: boolean;
	hideDetails?: boolean;
	rq?: boolean;
}>(), {
	readonly: false,
	hideDetails: true,
	rq: false,
})

const modelValue = defineModel({
	default: null
})
const colors = await useStone().colors() as any[];
</script>

<template>
	<v-select
		min-width="200"
		:label="$t('color') + $t('stone')"
		:hide-details
		:items="colors"
		:clearable="!readonly"
		:readonly
		item-title="color"
		item-value="color"
		:rules="[
			 v => (rq ? !!v || $t('needPick') : true)
		]"
		v-model="modelValue"
	>
		<template #item="{props, item}">
			<v-list-item v-bind="props">
				<template #title>
					<span class="text-body-2 text-uppercase font-weight-bold">
						{{ item.raw.color }}
					</span>
				</template>
				<template #append>
					<v-avatar
						variant="tonal"
						:color="item.raw.colorCode"
						icon="mdi-diamond"
					/>
				</template>
			</v-list-item>
		</template>
		<template #selection="{item, props}">
			<v-chip
				size="small"
				class="text-uppercase font-weight-bold"
			>
				{{ item.raw.color }}
				<v-icon
					icon="mdi-diamond"
					class="ml-2"
					:color="item.raw.colorCode"
				/>
			</v-chip>
		</template>
	</v-select>
</template>

<style scoped>

</style>