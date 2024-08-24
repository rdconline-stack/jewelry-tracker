<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import type {GemItem} from "~/types/gem";

defineProps<{
	items: any[]
}>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		maxWidth: '30',
		sortable: false
	},
	{
		title: $t('jewelryInfo'),
		key: 'jwInfo',
		sortable: false,
		fixed: true
	},
	{
		title: $t('gemDetail'),
		key: 'gem',
		align: 'center',
		sortable: false,
		width: 400,
	},
	{
		title: $t('total'),
		key: 'total',
		sortable: false
	}

])
const gems = ref<GemItem[]>([
	{
		width: 1,
		length: 1,
		shape: 'round',
		quantity: 5,
		weightCT: 0.2
	},
	{
		width: 1.1,
		length: 1.1,
		shape: 'heart',
		quantity: 15,
		weightCT: 1.5
	},
	{
		width: 2.5,
		length: 2.5,
		shape: 'round',
		quantity: 15,
		weightCT: 1.5
	},
	{
		width: 2.2,
		length: 2.2,
		shape: 'round',
		quantity: 5,
		weightCT: 2.5
	},
	{
		width: 2.3,
		length: 2.3,
		shape: 'round',
		quantity: 5,
		weightCT: 2.5
	}
]);
const sortLengthGem = computed(() =>
	gems.value.sort((a, b) => a.length - b.length)
)
</script>

<template>
	<v-data-table-virtual
		:headers
		:items
		:height="$vuetify.display.height - 148"
		hover
		fixed-header
		fixed-footer
	>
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
		<template #item.gem="{value}">
			<EntryGemEachInfo
				:items="sortLengthGem"
			/>
		</template>
		<template #item.total>
			<ul>
				<li>{{ $t('weight') }}៖ <b>{{ 2.3 }}</b> ct</li>
				<li>{{ $t('quantity') }}៖ <b>{{ 231 }}</b> p</li>
			</ul>
		</template>
		<template #bottom>
			<v-divider></v-divider>
			<div class="pa-2 d-flex flex-row align-center ga-2">
				<v-spacer/>
				<div>{{ $t('total') + $t('weight') }}៖</div>
				<v-chip
					class="font-weight-bold"
					color="indigo"
				>{{ 5.5 }} ct
				</v-chip>
				,
				<div>{{ $t('total') + $t('quantity') }}៖</div>
				<v-chip
					color="indigo"
					class="font-weight-bold"
				>{{ 138 }} p
				</v-chip>
			</div>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>