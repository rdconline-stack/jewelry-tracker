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
const gems = ref<GemItem[]>([])
</script>

<template>
	<v-data-table-virtual
		:headers
		:items
		fixed-header
		:height="$vuetify.display.height - 100"
	>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.jwInfo="{item}">
			<UtilJewelryInformation
				:width="320"
				:image-width="120"
				:image-height="100"
				:item
			/>
		</template>
		<template #item.gem="{item}">
			<v-list
				border
				class="ma-0 pa-0"
				density="compact"
			>
				<v-list-item class="bg-indigo-lighten-5">
				
				</v-list-item>
			</v-list>
		</template>
		<template #item.total>
			<ul>
				<li>ទម្ងន់៖ <b>{{ 2.3 }}</b> ct</li>
				<li>ចំនួន៖ <b>{{ 231 }}</b> p</li>
			</ul>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>