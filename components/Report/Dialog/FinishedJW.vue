<script
	setup
	lang="ts"
>
const props = defineProps<{
	items: any,
}>()
const emit = defineEmits<{
	(e: 'close'): void
}>();
const title = $t('finished') + $t('jw') + useDateFormat(props.items[0].finishedAt, 'ddd DD/MM/YYYY').value;
const icon = 'check-circle';

const summaryNet = computed(() => {
	const materials = [...new Set(props.items.map(item => item.materialCode))];
	return materials.map(material => {
		const filtered = (materialCode: string) => props.items.filter(item => item.materialCode === materialCode);
		return {
			materialCode: material,
			weightNet: sumKeys(filtered(material), ['weightNet'])
		}
	})
});
const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		width: '30',
		sortable: false,
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: '300',
		align: 'center',
	},
	{
		title: $t('jw'),
		key: 'jw',
		sortable: false,
		width: '350',
		align: 'center',
	},
	{
		title: $t('weight'),
		key: 'weight',
		sortable: false,
		width: '100',
		align: 'end',
		value: (item: any) => {
			return formatNum(item.weight)
		}
	},
	{
		title: $t('finishedBy'),
		key: 'finishedBy',
		sortable: false,
		align: 'end',
	}
];
const limit = ref(15);
const page = ref(1);
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="success"
		@close="emit('close')"
	>
		<div>
			<v-data-table
				hover
				:height="500"
				:items
				:headers
				:items-per-page-text="$t('itemsPerPageText')"
				fixed-header
				v-model:items-per-page="limit"
				v-model:page="page"
			>
				<template #item.index="{index}">
					<b>{{ index + 1 + (limit * (page - 1)) }}.</b>
				</template>
				<template #item.customerId="{value}">
					<LogicCustomer
						v-if="value"
						:id="value"
						#="{customerName, group}"
					>
						<div class="text-start"><b>{{ group }}</b>-{{ customerName }}</div>
					</LogicCustomer>
				</template>
				<template #item.jw="{item}">
					<UtilJewelryInformation
						width="340"
						hide-weight
						:item="item.metaData"
					/>
				</template>
				<template #item.finishedBy="{item}">
					<div class="d-flex justify-end">
						<UtilUserCreatedByProfile
							:item="item.metaData.finishedByProfile"
							:date="item.finishedAt"
							format="hh:mm a"
						/>
					</div>
				</template>
				<template #footer.prepend>
					<div class="d-flex flex-row mr-3 align-center">
						<div>{{ $t('weight') }}:
						</div>
						<v-chip
							variant="text"
							class="font-weight-bold"
						>{{ formatNum(sumKeys(items, ['weight'])) }}
						</v-chip>
						<div>{{ $t('weightNet') }}:
						</div>
						(
						<template v-for="s in summaryNet">
							<div class="pr-1">{{ s.materialCode }}:</div>
							<v-chip
								size="small"
								:color="s.materialCode === 'S' ?'grey' :'accent'"
								variant="elevated"
							>{{ formatNum(s.weightNet) }}
							</v-chip>
						</template>
						)
					</div>
				</template>
			</v-data-table>
		</div>
	</UtilDialogCard>
</template>

<style scoped>

</style>