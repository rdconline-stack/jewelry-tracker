<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const prop = defineProps<{
	item: any
}>()

const emit = defineEmits<{
	(e: 'close', res?: any): void,
}>();
const {
	data,
	status
} = useLazyAsyncData(`entryBy${prop.item.id}`, async () => await useEntry().listByCastId(prop.item.id));
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false
	},
	{
		title: $t('status'),
		key: 'status',
		sortable: false
	},
	{
		title: $t('qty'),
		key: 'progress',
		sortable: false
	},
	{
		title: $t('action'),
		key: 'action',
		sortable: false,
		value: (item: any) => item
	},
]
</script>

<template>
	<UtilDialogCard
		icon="account-hard-hat-outline"
		:title="$t('entry') + $t('jeweller')"
		@close="emit('close')"
	>
		<v-sheet
			min-height="600"
			min-width="800"
			v-if="status == 'pending'"
		>
			<UtilLoading/>
		</v-sheet>
		<div v-if="status  == 'success'">
			<v-data-table-virtual
				:headers
				:height="600"
				:items="data"
			>
				<template #item.index="{index}">
					<b>{{ index + 1 }}.</b>
				</template>
				<template #item.entryNumber="{item, value}">
					<h4>{{ value }}</h4>
					<LogicEntryCategory
						:id="item.categoryId"
						#="{title, color}"
					>
						<span :class="`text-${color}`">{{ title }}</span>
					</LogicEntryCategory>
				</template>
			</v-data-table-virtual>
		</div>
	</UtilDialogCard>
</template>

<style scoped>

</style>