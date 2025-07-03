<script
	setup
	lang="ts"
>
interface Props {
	item: any;
}

const props = defineProps<Props>();
const colors = ref({
	addMaterial: 'indigo',
	remainMaterial: 'purple',
	addStone: 'purple',
	remainStone: 'indigo-accent-3'
});
const categoryMap = useState<any>('entryCategoryMap');
provide('colors', colors);
provide('item', props.item);
const emit = defineEmits<{
	(e: 'close', item?: any): void;
}>();
const res = ref(null)
const selectSection = ref<'Material' | 'Stone'>('Material');

useAsyncData('stones', () => useStone().list())
useAsyncData('stoneShape', () => useStone().listShape())
useAsyncData('sizeChart', () => useStone().listSizeChart());
onMounted(() => {
	if (categoryMap.value[props.item.categoryId].stage.toLowerCase() === 'setting') {
		selectSection.value = 'Stone'
	}
})
</script>

<template>
	<v-card min-width="940">
		<v-card-title class="text-body-2 font-weight-bold d-flex ga-2 align-center">
			{{ $t('add') + ' ' + $t('return') + ' ' + $t('entry') }}(
			<b>{{ item.entryNumber }}</b>
			<LabelCategory
				:id="item.categoryId"
				size="small"
			/>
			)
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0">
			<v-btn-toggle
				variant="outlined"
				divided
				class="ma-2"
				v-model="selectSection"
				mandatory
			>
				<v-btn
					append-icon="mdi-weather-hail"
					:text="$t('material')"
					value="Material"
					:disabled="categoryMap[item.categoryId].stage.toLowerCase() === 'setting'"
				></v-btn>
				<v-btn
					append-icon="mdi-diamond-stone"
					:text="$t('stone')"
					value="Stone"
					:disabled="categoryMap[item.categoryId].stage.toLowerCase() !== 'setting'"
				></v-btn>
			</v-btn-toggle>
			<v-sheet>
				<EntryAccessoryAsMaterialNote
					v-model:res="res"
					v-if="selectSection === 'Material'"
					@update:res="res = item.entryNumber "
				/>
				<EntryAccessoryAsStoneNote
					v-if="selectSection === 'Stone'"
				/>
			</v-sheet>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				variant="tonal"
				:text="$t('close')"
				color="error"
				@click="emit('close', res)"
			></v-btn>
			<v-spacer></v-spacer>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>
