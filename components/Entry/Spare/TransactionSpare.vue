<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

interface Props {
	entryId: number;
}

const props = defineProps<Props>();
onMounted(async () => {
	await getTransaction();
})
const headers = ref<Header[]>([
	{
		title: $t('complement'),
		align: 'center',
		key: 'code',
		sortable: false,
	},
	{
		title: $t('parent') + $t('jw'),
		align: 'center',
		key: 'parentCode',
		sortable: false,
	},
	{
		title: $t('updatedAt'),
		align: 'start',
		key: 'updatedAt',
		sortable: false,
		width: 200
	},
	{
		title: $t('note'),
		key: 'activityNote',
		sortable: false,
	},
	{
		title: $t('weight') + $t('merged'),
		align: 'end',
		key: 'weight',
		sortable: false,
		width: 120,
		value: (item: any) => formatNum(item.weight)
	},

]);
const loading = ref(false);
const items = ref<any[]>([]);
const getTransaction = async () => {
	loading.value = true
	const data = await useEntry().entryNotes({entryId: props.entryId})
	if (data) {
		items.value = data;
	}
	loading.value = false
}
const total = computed(() => items.value.reduce((a, b) => a + b.weight, 0));
defineExpose({getTransaction})
</script>

<template>
	<v-data-table-virtual
		:headers
		:items="items"
		:loading
		height="600"
		fixed-header
		density="compact"
		class="border-dashed border-sm border-orange rounded text-caption"
	>
		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row align-center pa-2 justify-end ga-3">
				<div>ទម្ងន់សរុបដែលបានបន្ថែម៖
				</div>
				<v-chip
					class="font-weight-bold"
					color="primary"
				>{{ formatNum(total) }}
				</v-chip>
			</div>
		</template>
		<template #top>
			<div class="d-flex flex-row justify-center align-center py-4 text-warning text-body-2">
				<h4>កំណត់ចំណាំគ្រឿងដែលបានផ្គុំចូលបញ្ជី</h4>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				:title="$t('noData')"
			/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.parentCode="{value }">
			<b>{{ value }}</b>
		</template>
		<template #item.weight="{value}">
			<b>{{ value }}</b>
		</template>
		<template #item.updatedAt="{value,item}">
			<UtilUserCreatedByProfile
				:item="item.updatedByProfile"
				:date="value"
				format="DD/MM/YY hh:mm A"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>