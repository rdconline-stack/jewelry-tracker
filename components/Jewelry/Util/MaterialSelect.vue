<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'keydown:enter'): void
}>();
const materialCode = defineModel('code', {
	default: null,
	required: true,
})
const netLevel = defineModel('level', {
	default: null,
	required: true,
});

const materials = useState<any[]>('materials', () => []);

</script>

<template>
	<v-row dense>
		<v-col cols="5">
			<v-select
				:label="$t('material')"
				item-value="code"
				:items="materials"
				hide-selected
				clearable
				v-model="materialCode"
			>
				<template #chip="{item}">
					<v-chip
						:color="item.raw.color"
						variant="elevated"
						elevation="2"
					>{{ item.raw.code }}
					</v-chip>
				</template>
				<template #item="{props, item}">
					<v-list-item
						variant="flat"
						:base-color="item.raw.color"
						v-bind="props"
					>
						<template #title>
							<span
								class="text-body-2"
							>{{ item.title }}</span>
						</template>
					</v-list-item>
				</template>
			</v-select>
		</v-col>
		<v-col cols="7">
			<v-text-field
				:label="$t('netLevel') + '(%)'"
				suffix="%"
				type="number"
				clearable
				hide-spin-buttons
				v-model="netLevel"
				@keydown.enter="emit('keydown:enter')"
			></v-text-field>
		</v-col>
	</v-row>
</template>

<style scoped>

</style>