<script
	setup
	lang="ts"
>
import type {GemItem} from "~/types/gem";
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

]);
const sortByLength = computed(() => prop.items.sort((a, b) => a.length - b.length));
const total = computed(() => {
	let weight: number = 0;
	let quantity: number = 0;
	prop.items.forEach(e => {
		weight += e.weightCT;
		quantity += e.quantity;
	})
	return {
		weight,
		quantity
	}
});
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
			class="pa-0 ma-0 my-1 border-t border-e border-s"
			:density
			:headers="isHeader ? headers : undefined"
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
					#default="{dialog}"
				>
					<v-btn
						class="font-weight-bold"
						variant="tonal"
						:text="$t('prepare')"
						@click="dialog"
					></v-btn>
				</GemFormCount>
			</template>
			<template #bottom>
				<div class="pa-2 ga-2 d-flex flex-row align-center justify-space-between">
					{{ $t('total') }}៖
					<v-spacer/>
					<v-chip class="font-weight-bold">
						{{ formatNumber(total.weight, 'standard', 2) }} CT
					</v-chip>
					<v-chip class="font-weight-bold text-indigo">
						{{ formatNumber(total.quantity, 'standard', 0) }} P
					</v-chip>
				</div>
				<v-divider/>
			</template>
		
		</v-data-table-virtual>
	</v-sheet>
</template>

<style scoped>

</style>