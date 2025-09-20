<script
	setup
	lang="ts"
>
const props = defineProps<{
	id: number
}>();
const headers = ref<readonly any[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 60,
	},
	{
		title: $t('type'),
		key: 'type',
		sortable: false,
		width: 200,
	},
	{
		title: $t('init'),
		key: 'init',
		sortable: false,
		align: 'start',
		width: 130,
	},
	{
		title: $t('process'),
		key: 'movement',
		sortable: false,
		align: 'end',
		width: 130,
	},
	{
		title: $t('latest'),
		key: 'latest',
		sortable: false,
		width: 130,
		align: 'end',
	},
	{
		title: $t('description'),
		key: 'description',
		sortable: false,
		align: 'end',
		width: 330,
	},
	{
		title: $t('date'),
		key: 'updatedAt',
		sortable: false,
		align: 'end'
	}
])
const types = [
	{
		value: 'export',
		color: 'accent',
		icon: 'mdi-file-export-outline'
	},
	{
		value: 'edit',
		color: 'error',
		icon: 'mdi-restore-alert'
	},
	{
		value: 'import',
		color: 'success',
		icon: 'mdi-file-import-outline'
	}
];
const items = ref<any[]>([]);
const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	const data = await useStone().transaction(props.id);
	if (data) items.value = data;
	items.value = Array.from(items.value).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
	loading.value = false;
}
const mapTypes = (value): any => Array.from(types).find(item => item.value == value);
onMounted(() => {
	fetchData();
})
</script>

<template>
	<v-data-table-virtual
		class="border rounded"
		fixed-header
		density="compact"
		hover
		:height="$vuetify.display.height - 100"
		:items
		:headers
		:loading
	>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<UtilLoading color="warning"/>
		</template>
		<template #top>
			<div class="d-flex flex-row justify-center ga-1 align-center pa-0 text-accent">
				<span class="font-weight-bold text-decoration-underline">តារាងចលនាស្តុក</span>
				<v-avatar
					variant="tonal"
					icon="mdi-swap-vertical"
				/>
			</div>
			<v-divider/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.type="{value}">
			<v-chip
				label
				variant="text"
				class="font-weight-bold"
				:text="$t(mapTypes(value.toLowerCase())?.value)"
				:color="$t(mapTypes(value.toLowerCase())?.color)"
				:prepend-icon="$t(mapTypes(value.toLowerCase())?.icon)"
			>
			</v-chip>
		</template>
		<template #item.init="{item}">
			<div class="d-flex flex-column">
				<div>
					<span>{{ formatNum(item.earlyWeight, 'standard', 2) }}</span><span class="text-accent">CT</span>
				</div>
				<v-sheet
					max-width="80"
					class="py-1"
				>
					<v-divider
						opacity="100"
						color="primary"
						thickness="1"
					/>
				</v-sheet>
				<div>
					<span>{{ formatNum(item.earlyQuantity) }}</span><span class="text-primary">P</span>
				</div>
			</div>
		</template>
		<template #item.movement="{item}">
			<v-sheet
				class="d-flex flex-column align-end"
			>
				<div>
					<b>{{ formatNum(item.weight, 'standard', 2, true) }}</b><span class="text-accent">CT</span>
				</div>
				<div>
					<v-divider
						width="80"
						opacity="100"
						inset
						:color="item.weight > 0 ? 'success': 'accent'"
						thickness="2"
					/>
				</div>
				<div>
					<b>{{ formatNum(item.quantity, 'standard', 0, true) }}</b><span class="text-primary">P</span>
				</div>
			</v-sheet>
		</template>
		<template #item.latest="{item}">
			<div class="d-flex flex-column align-end">
				<div>
					<span>{{ formatNum(item.earlyWeight + item.weight, 'standard', 2)
						}}</span><span class="text-accent">CT</span>
				</div>
				<v-sheet
					width="80"
					max-width="80"
					class="py-1"
				>
					<v-divider
						opacity="100"
						color="primary"
						thickness="1"
					/>
				</v-sheet>
				<div>
					<span>{{ formatNum(item.earlyQuantity + item.quantity) }}</span><span class="text-primary">P</span>
				</div>
			</div>
		</template>
		<template #item.updatedAt="{item}">
			<div class="d-flex justify-end">
				<UtilUserCreatedByProfile
					:width="200"
					:item="item.createdByProfile"
					:date="item.createdAt"
					show-time-ago
				/>
			</div>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>