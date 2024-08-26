<script
	setup
	lang="ts"
>
import type {CountedItem, GemItem} from "~/types/gem";
import type {Header} from "~/types/type";

const prop = withDefaults(defineProps<{
	items: GemItem[],
	width: number,
	loading: boolean;
	isHeader?: boolean;
	density?: 'default' | 'compact' | 'comfortable';
	isCounted?: boolean;
}>(), {
	density: 'default',
	loading: false,
	isHeader: true,
	isCounted: false,
});
const emit = defineEmits<{
	(e: 'update', item: CountedItem): void;
}>()
const shapeMap = useState<any>('shapeMap');
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		fixed: true,
		width: 20,
		align: 'center'
	},
	{
		title: $t('shape'),
		key: 'shape',
		sortable: false,
		align: 'center',
		value: (e: GemItem) => shapeMap.value ? shapeMap.value[e.shape].avatarUrl : undefined,
	},
	{
		title: $t('size'),
		key: 'size',
		sortable: false,
		align: 'start',
	},
	{
		title: $t('weight') + 'CT',
		key: 'weightCT',
		sortable: false,
		align: 'end',
		value: (e: GemItem) => e.weightCT + ' CT'
	},
	{
		title: $t('quantity') + 'គ្រាប់',
		key: 'quantity',
		sortable: false,
		align: 'end',
		value: (e: GemItem) => e.quantity + ' P'
	},
	{
		title: $t('countedQty') + 'គ្រាប់',
		key: 'currentQuantity',
		sortable: false,
		align: 'end',
		value: (e: GemItem) => e.currentQuantity
	},

]);
const sortByLength = computed(() => prop.items.sort((a, b) => a.length - b.length));
const total = computed(() => {
	let weight: number = 0;
	let quantity: number = 0;
	let count: number = 0;
	prop.items.forEach(e => {
		weight += e.weightCT;
		quantity += e.quantity;
		if (e.currentQuantity) {
			count += e.currentQuantity;
		}
	})
	return {
		weight,
		quantity,
		count
	}
});
const colorCurrentQty = (mainValue: number, compareValue?: number) => {
	if (compareValue === mainValue) {
		return 'success'
	}
	return 'error'
};
const updatedAction = (selectedItem: GemItem, countedItem: CountedItem) => {
	if (selectedItem.currentQuantity || countedItem.countedQuantity) {
		selectedItem.currentQuantity = parseInt(String(selectedItem.currentQuantity)) + parseInt(String(countedItem.countedQuantity))
	}
	emit('update', countedItem);
}
watchEffect(() => {
	if (prop.isCounted) {
		headers.value.push({
			title: $t('actionCount'),
			key: 'action',
			sortable: false,
			align: 'end',
		})
	}
})

</script>

<template>
	<v-sheet
		rounded
		:width
	>
		<v-data-table-virtual
			:items="sortByLength"
			:loading
			:density
			:headers="isHeader ? headers : undefined"
			:height="$vuetify.display.height - 201"
			class="pa-0 ma-0 my-1 border-t border-e border-s"
		>
			<template #top>
				<div class="text-center py-3 font-weight-bold text-decoration-underline">{{ $t('infoGem') }}</div>
				<v-divider></v-divider>
			</template>
			<template #no-data>
				<UtilEmpty/>
			</template>
			<template #item.index="{index}">
				<b>{{ index + 1 }}.</b>
			</template>
			<template #item.shape="{value}">
				<div class="text-center d-flex justify-center align-center">
					<UtilImage
						:border="false"
						:src="value"
						:width="40"
						:height="40"
					/>
				</div>
			</template>
			<template #item.size="{item}">
				<div class="d-flex flex-row align-center">
					<v-sheet
						width="50"
						class="text-indigo font-weight-bold"
					>{{ item.length }} mm
					</v-sheet>
					<span class="px-2">X {{ item.width }}</span>
				</div>
			</template>
			<template #item.action="{item}">
				<GemFormCount
					:item="item"
					@close="updatedAction(item, $event)"
					#default="{dialog}"
				>
					<v-btn
						:disabled="item.quantity === item.currentQuantity"
						append-icon="mdi-square-rounded-badge-outline"
						class="font-weight-bold"
						variant="tonal"
						:text="$t('prepare')"
						@click="dialog"
					></v-btn>
				</GemFormCount>
			</template>
			<template #item.currentQuantity="{value, item}">
				<v-chip
					class="font-weight-bold"
					:color="colorCurrentQty(item.quantity, item?.currentQuantity)"
				>{{ value }}
				</v-chip>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="pa-2 ga-2 d-flex flex-row align-center justify-space-between">
					{{ $t('total') }}៖
					<v-spacer/>
					<v-chip class="font-weight-bold">
						{{ formatNumber(total.weight, 'standard', 2) }} CT
					</v-chip>
					<v-chip class="font-weight-bold text-indigo">
						{{ formatNumber(total.quantity, 'standard', 0) }} P
					</v-chip>
					<v-chip
						class="font-weight-bold"
						:color="total.quantity === total.count ? 'success' : 'error'"
					>
						{{ formatNumber(total.count, 'standard', 0) }} CT
					</v-chip>
				</div>
				<v-divider/>
			</template>
		
		</v-data-table-virtual>
	</v-sheet>
</template>

<style scoped>

</style>