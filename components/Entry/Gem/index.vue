<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import type {CountedItem} from "~/types/gem";

defineProps<{
	items: any[]
}>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('jewelryInfo'),
		key: 'jwInfo',
		sortable: false,
	},
	{
		title: $t('totalStone') + $t('count'),
		key: 'totalStone',
		align: 'start',
		sortable: false,
		width: 200,
	},
	{
		title: $t('weight') + $t('effectAfterStone'),
		key: 'effect',
		align: 'start',
		sortable: false,
	},
]);
const expand = ref([])
const gems = ref<CountedItem[]>([
	{
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "customer",
		"stoneTypeId": 5,
		"countedQuantity": 3,
		"countedWeightCT": 0.03,
		"countedWeightL": 0.14
	},
	{
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "stock",
		"stoneTypeId": 5,
		"countedQuantity": 50,
		"countedWeightCT": 0.45,
		"countedWeightL": 2.4
	},
	{
		"photoUrl": "2024/test/jewelry1724752289993.png",
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "unknown",
		"stoneTypeId": 5,
		"countedQuantity": 100,
		"countedWeightCT": 0.9,
		"countedWeightL": 4.8
	},
	{
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "stock",
		"stoneTypeId": 5,
		"countedQuantity": 100,
		"countedWeightCT": 0.9,
		"countedWeightL": 4.8
	},
	{
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": 'unknown',
		"stoneTypeId": 5,
		"countedQuantity": 1,
		"countedWeightCT": 0.01,
		"countedWeightL": 0.05
	}
]);
const sortLengthGem = computed(() =>
	gems.value.sort((a, b) => a.length - b.length)
)
</script>

<template>
	<v-data-table-virtual
		v-model="expand"
		:headers
		:items="items || []"
		:height="$vuetify.display.height - 145"
		show-expand
		fixed-header
		fixed-footer
	>
		<template v-slot:expanded-row="{ columns }">
			<tr class=" ma-0">
				<td
					:colspan="columns.length"
					class="pa-1 px-2"
				>
					<v-card
						elevation="0"
						border
					>
						<v-card-text class="pa-0">
							
							<EntryGemEachInfo
								:items="sortLengthGem"
							/>
							<v-card-actions>
								<v-btn block>
									approve
								</v-btn>
							</v-card-actions>
						</v-card-text>
					</v-card>
				</td>
			</tr>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.jwInfo="{item}">
			<div class="d-flex flex-column justify-start">
				<UtilJewelryInformation
					:width="320"
					:image-width="120"
					:image-height="100"
					:item
				/>
			</div>
		</template>
		<template #item.totalStone="{item}">
			<ul>
				<li>{{ $t('weight') + 'លី' }}៖ <b>{{ 22 }}</b> l</li>
				<li>{{ $t('weight') + 'ការ៉ាត់' }}៖ <b>{{ 1.7 }}</b> ct</li>
				<li>{{ $t('quantity') + 'គ្រាប់' }}៖ <b class="text-indigo-accent-4">{{ 60 }}</b> p</li>
			</ul>
		</template>
		<template #item.effect="{item}">
			<div class="d-flex flex-row align-center ga-1">
				<v-icon icon="mdi-barley"/>
				<b>{{ 250 }}</b>
				<div>+</div>
				<v-icon
					color="orange-accent-4"
					icon="mdi-account-hard-hat"
				/>
				<b class="text-orange-accent-4">{{ 22 }}</b>
				≈
				<b> {{ 272 }}</b>
			</div>
			<v-sheet height="10"/>
			<v-alert
				variant="tonal"
				color="warning"
				density="compact"
				border="end"
			>ត្រួតពិនិត្យដើម្បីផ្តល់ឲ្យជាង
			</v-alert>
		</template>
		<template #bottom>
			<v-divider></v-divider>
			<div class="pa-2 d-flex flex-row align-center ga-2">
				<div>{{ $t('total') }}</div>
				<v-spacer/>
				<div>{{ $t('weight') }}៖ <b>{{ 250 }}</b> L</div>
				,
				<div>{{ $t('quantity') }}៖ <b>{{ 473 }}</b> p</div>
			</div>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>