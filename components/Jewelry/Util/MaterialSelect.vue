<script
	setup
	lang="ts"
>

const prop = withDefaults(defineProps<{
	hideDetails?: boolean,
	readonly?: boolean,
	required?: boolean,
	filterAskRate?: any,
}>(), {
	filterAskRate: [],
	required: false,
	hideDetails: false,
	readonly: false,
})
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

const materials = computed(() => {
	const state = useState<any[]>('materials', () => [])
	return prop.filterAskRate.length > 0 ? Array.from(state.value).filter(m => prop.filterAskRate.includes(m.code)) : state.value

});

</script>

<template>
	<v-row dense>
		<v-col cols="6">
			<v-select
				:label="$t('material')"
				item-value="code"
				:items="materials"
				:hide-details="hideDetails"
				:readonly
				clearable
				hide-selected
				:rules="[
					v=> (!v && required) ? $t('needInput') :true
				]"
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
		<v-col cols="6">
			<v-text-field
				:label="$t('netLevel') + '(%)'"
				suffix="%"
				type="number"
				:clearable="!readonly"
				:hide-details
				hide-spin-buttons
				:readonly
				v-model="netLevel"
				@focusin="$event.target.select()"
				:rules="[
					v=> (!v && required) ? $t('needInput') :true,
					v=> v < 0 || v> 100 ? $t('between') +' 0-100' : true
				]"
				@keydown.enter="emit('keydown:enter')"
			></v-text-field>
		</v-col>
	</v-row>
</template>

<style scoped>

</style>