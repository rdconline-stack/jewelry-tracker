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
const dialog = ref(false);
const lengths = await useStone().lengths() as any[];
const search = ref(null);
const findExitLength = defineModel('found', {
	default: true,
})
const filteredLengths = computed(() => {
	let filteredItems = lengths;
	if (search.value) filteredItems = searchStringKey(filteredItems, ['length'], search.value)
	return filteredItems;
});
const updateValue = (value: number) => {
	const compareValue = parseFloat(String(value))
	const lengths = Array.from(filteredLengths.value || []);
	findExitLength.value = Array.from(lengths).some(l => formatNum(l.length, 'standard', 1) === formatNum(compareValue, 'standard', 1));
};
const select = (length: string) => {
	modelValue.value = length;
	dialog.value = false;
}
</script>

<template>
	<div class="d-flex flex-row ga-1">
		<v-text-field
			:readonly
			width="120"
			label="បណ្តោយ"
			:clearable="!readonly"
			type="number"
			hide-spin-buttons
			:hide-details
			:rules="[
				 v => (rq ? !!v  || $t('needInput') : true),
				 v => v > 0 || $t('needBiggerThan') + '0',
				 v => /^-?\d+(\.\d+)?$/.test(v) || 'Only numbers allowed'
			]"
			v-model="modelValue"
			@update:model-value="updateValue($event)"
		>

		</v-text-field>
	</div>
	<v-dialog
		persistent
		width="auto"
		v-model="dialog"
	>
		<UtilDialogCard
			:title="$t('pick') + $t('mainLength')"
			icon="diameter"
			@close="dialog=false"
		>
			<div class="pa-2">
				<v-text-field
					append-inner-icon="$search"
					hide-details
					autofocus
					v-model="search"
				></v-text-field>
			</div>
			<v-list
				class="ma-0 pa-0"
				density="compact"
				min-width="300"
				lines="one"
				:height="400"
			>
				<v-list-item
					class="border-b"
					v-for="l in filteredLengths"
					@click="select(l.length)"
				>
					{{ formatNum(l.length, 'standard', 1) }}mm
				</v-list-item>
			</v-list>
		</UtilDialogCard>
	</v-dialog>
</template>

<style scoped>

</style>